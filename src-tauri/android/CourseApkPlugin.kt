package com.qrofessor.coding

import android.app.Activity
import android.content.Intent
import android.content.pm.PackageInfo
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.content.FileProvider
import app.tauri.annotation.Command
import app.tauri.annotation.InvokeArg
import app.tauri.annotation.TauriPlugin
import app.tauri.plugin.Invoke
import app.tauri.plugin.JSObject
import app.tauri.plugin.Plugin
import java.io.File

@InvokeArg
class ApkPath {
    lateinit var path: String
}

@TauriPlugin
class CourseApkPlugin(private val activity: Activity) : Plugin(activity) {
    @Command
    fun scheduleCourseRefresh(invoke: Invoke) {
        CourseCacheWorker.schedule(activity.applicationContext)
        invoke.resolve(JSObject())
    }

    @Suppress("DEPRECATION")
    @Command
    fun isStoreInstall(invoke: Invoke) {
        val manager = activity.packageManager
        val source = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            manager.getInstallSourceInfo(activity.packageName).installingPackageName
        } else {
            manager.getInstallerPackageName(activity.packageName)
        }
        invoke.resolve(JSObject().apply { put("store", source == "com.android.vending") })
    }

    @Command
    fun requestPermission(invoke: Invoke) {
        val allowed = Build.VERSION.SDK_INT < Build.VERSION_CODES.O ||
            activity.packageManager.canRequestPackageInstalls()
        if (!allowed) {
            activity.runOnUiThread {
                activity.startActivity(Intent(
                    Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + activity.packageName)
                ))
            }
        }
        invoke.resolve(JSObject().apply { put("allowed", allowed) })
    }

    @Command
    fun installVerifiedApk(invoke: Invoke) {
        try {
            val path = File(invoke.parseArgs(ApkPath::class.java).path).canonicalFile
            val cache = File(activity.cacheDir, "course-uploads/course-update.apk").canonicalFile
            require(path == cache && path.isFile) { "APK is outside the course cache" }
            verifyInstalledPackage(path)
            val uri = FileProvider.getUriForFile(activity, activity.packageName + ".course-updates", path)
            activity.runOnUiThread {
                try {
                    activity.startActivity(Intent(Intent.ACTION_VIEW).apply {
                        setDataAndType(uri, "application/vnd.android.package-archive")
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    })
                    invoke.resolve(JSObject())
                } catch (error: Exception) {
                    invoke.reject("Android could not open the installer", error)
                }
            }
        } catch (error: Exception) {
            invoke.reject("Android rejected the downloaded update", error)
        }
    }

    @Suppress("DEPRECATION")
    private fun verifyInstalledPackage(file: File) {
        val manager = activity.packageManager
        val flags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            PackageManager.GET_SIGNING_CERTIFICATES
        } else {
            PackageManager.GET_SIGNATURES
        }
        val archive = requireNotNull(manager.getPackageArchiveInfo(file.path, flags))
        val installed = manager.getPackageInfo(activity.packageName, flags)
        require(archive.packageName == installed.packageName) { "APK package name does not match" }
        require(version(archive) > version(installed)) { "APK version must be newer" }
        val installedSigners = signers(installed)
        require(installedSigners.isNotEmpty() && signers(archive) == installedSigners) {
            "APK signing certificate does not match"
        }
    }

    @Suppress("DEPRECATION")
    private fun signers(info: PackageInfo): Set<android.content.pm.Signature> =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            info.signingInfo?.apkContentsSigners?.toSet().orEmpty()
        } else {
            info.signatures?.toSet().orEmpty()
        }

    @Suppress("DEPRECATION")
    private fun version(info: PackageInfo): Long =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) info.longVersionCode
        else info.versionCode.toLong()
}
