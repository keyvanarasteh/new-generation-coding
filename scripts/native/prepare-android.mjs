import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const config = JSON.parse(readFileSync('src-tauri/tauri.conf.json', 'utf8'));
const main = 'src-tauri/gen/android/app/src/main';
const java = join(main, 'java', ...config.identifier.split('.'));
mkdirSync(java, { recursive: true });
for (const file of ['CourseApkPlugin.kt', 'CourseCacheWorker.kt']) {
  copyFileSync(join('src-tauri/android', file), join(java, file));
}
const gradleFile = join(main, '..', '..', 'build.gradle.kts');
const gradle = readFileSync(gradleFile, 'utf8');
const dependency = 'implementation("androidx.work:work-runtime:2.11.1")';
if (!gradle.includes(dependency)) {
  if (!gradle.includes('dependencies {')) throw new Error('Missing Android dependencies block');
  writeFileSync(gradleFile, gradle.replace('dependencies {', `dependencies {\n    ${dependency}`));
}

if (process.argv[2] === 'sideload') {
  const javaManifest = join(main, 'AndroidManifest.xml');
  const source = readFileSync(javaManifest, 'utf8');
  const permission = 'android.permission.REQUEST_INSTALL_PACKAGES';
  if (source.includes(permission) || !source.includes('</application>') || !source.includes('</manifest>')) {
    throw new Error('The generated manifest does not have the expected store build shape.');
  }
  writeFileSync(javaManifest, source.replace('</application>', `  <provider
      android:name="androidx.core.content.FileProvider"
      android:authorities="\${applicationId}.course-updates"
      android:exported="false"
      android:grantUriPermissions="true">
      <meta-data
        android:name="android.support.FILE_PROVIDER_PATHS"
        android:resource="@xml/course_update_paths" />
    </provider>
  </application>`).replace('</manifest>', `  <uses-permission android:name="${permission}" />\n</manifest>`));
  const resources = join(main, 'res', 'xml');
  mkdirSync(resources, { recursive: true });
  writeFileSync(join(resources, 'course_update_paths.xml'), `<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="http://schemas.android.com/apk/res/android">
  <cache-path name="course-updates" path="course-uploads/" />
</paths>
`);
}
