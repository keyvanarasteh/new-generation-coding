package com.qrofessor.coding

import android.content.Context
import android.util.Base64
import android.util.Base64OutputStream
import androidx.work.Constraints
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequest
import androidx.work.WorkManager
import androidx.work.Worker
import androidx.work.WorkerParameters
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import java.util.concurrent.TimeUnit

class CourseCacheWorker(context: Context, settings: WorkerParameters) : Worker(context, settings) {
    companion object {
        private const val RELEASES = "https://github.com/keyvanarasteh/new-generation-coding/releases"
        private const val INDEX = "course-content-index.json"
        private const val ARCHIVE = "course-content.json.gz"
        private const val MAX_ARCHIVE = 40 * 1024 * 1024

        fun schedule(context: Context) {
            val constraints = Constraints.Builder()
                .setRequiredNetworkType(NetworkType.CONNECTED)
                .setRequiresBatteryNotLow(true)
                .build()
            val request = PeriodicWorkRequest.Builder(CourseCacheWorker::class.java, 6, TimeUnit.HOURS)
                .setInitialDelay(6, TimeUnit.HOURS)
                .setConstraints(constraints)
                .build()
            WorkManager.getInstance(context).enqueueUniquePeriodicWork(
                "verified-course-cache", ExistingPeriodicWorkPolicy.KEEP, request
            )
        }
    }

    override fun doWork(): Result {
        var temporary: File? = null
        return try {
            val metadata = fetchBytes("$RELEASES/latest/download/$INDEX", 16 * 1024) ?: return Result.success()
            val index = JSONObject(metadata.toString(Charsets.UTF_8))
            val version = index.getString("version")
            val preferences = applicationContext.getSharedPreferences("course-cache", Context.MODE_PRIVATE)
            if (version == preferences.getString("downloaded-version", null)) return Result.success()
            val expectedSize = index.getInt("size")
            val checksum = index.getString("sha256")
            require(Regex("[0-9]{1,8}\\.[0-9]{1,8}\\.[0-9]{1,8}").matches(version))
            require(expectedSize in 1..MAX_ARCHIVE && Regex("[a-f0-9]{64}").matches(checksum))
            val contentUrl = "$RELEASES/download/native-v$version/$ARCHIVE"
            require(index.getString("url") == contentUrl)
            val signature = fetchBytes("$RELEASES/download/native-v$version/$INDEX.sig", 16 * 1024)
                ?: return Result.retry()
            val staged = File(applicationContext.filesDir, "offline-course-background.json")
            val file = File.createTempFile("course-refresh-", ".tmp", applicationContext.filesDir)
            temporary = file
            val digest = MessageDigest.getInstance("SHA-256")
            connect(contentUrl).useConnection { connection ->
                check(connection.responseCode == 200)
                file.outputStream().use { output ->
                    val metadata64 = Base64.encodeToString(metadata, Base64.NO_WRAP)
                    val signature64 = Base64.encodeToString(signature, Base64.NO_WRAP)
                    output.write("{\"metadata\":\"$metadata64\",\"signature\":\"$signature64\",\"archive\":\"".toByteArray())
                    var count = 0
                    val buffer = ByteArray(64 * 1024)
                    Base64OutputStream(output, Base64.NO_WRAP or Base64.NO_CLOSE).use { encoded ->
                        connection.inputStream.use { input ->
                            while (!isStopped) {
                                val length = input.read(buffer)
                                if (length < 0) break
                                count += length
                                check(count <= expectedSize)
                                digest.update(buffer, 0, length)
                                encoded.write(buffer, 0, length)
                            }
                        }
                    }
                    check(!isStopped && count == expectedSize)
                    check(digest.digest().joinToString("") { "%02x".format(it) } == checksum)
                    output.write("\"}".toByteArray())
                    output.fd.sync()
                }
            }
            // Rust verifies the signature again before reading anything from this staging file.
            android.system.Os.rename(file.path, staged.path)
            preferences.edit().putString("downloaded-version", version).apply()
            Result.success()
        } catch (_: Exception) {
            Result.retry()
        } finally {
            temporary?.delete()
        }
    }

    private fun fetchBytes(url: String, limit: Int): ByteArray? {
        return connect(url).useConnection { connection ->
            if (connection.responseCode == 404) return@useConnection null
            check(connection.responseCode == 200)
            connection.inputStream.use { input ->
                val buffer = java.io.ByteArrayOutputStream()
                val read = ByteArray(4096)
                while (!isStopped) {
                    val count = input.read(read)
                    if (count < 0) break
                    check(buffer.size() + count <= limit)
                    buffer.write(read, 0, count)
                }
                check(!isStopped)
                buffer.toByteArray()
            }
        }
    }

    private fun <T> HttpURLConnection.useConnection(block: (HttpURLConnection) -> T): T =
        try { block(this) } finally { disconnect() }

    private fun connect(address: String): HttpURLConnection {
        var url = URL(address)
        repeat(4) {
            require(url.protocol == "https" && url.userInfo == null &&
                (url.host == "github.com" || url.host == "release-assets.githubusercontent.com"))
            val connection = url.openConnection() as HttpURLConnection
            connection.instanceFollowRedirects = false
            connection.connectTimeout = 15_000
            connection.readTimeout = 30_000
            if (connection.responseCode !in 300..399) return connection
            val destination = connection.getHeaderField("Location")
            connection.disconnect()
            url = URL(url, requireNotNull(destination))
        }
        error("too many GitHub release redirects")
    }
}
