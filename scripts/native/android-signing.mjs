import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const { ANDROID_KEYSTORE, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD, ANDROID_STORE_PASSWORD, RUNNER_TEMP } = process.env;
if (![ANDROID_KEYSTORE, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD, ANDROID_STORE_PASSWORD, RUNNER_TEMP].every(Boolean)) {
  throw new Error('Configure the Android signing secrets before tagging a release.');
}
writeFileSync(join(RUNNER_TEMP, 'ngc-upload.jks'), Buffer.from(ANDROID_KEYSTORE, 'base64'), { mode: 0o600 });

const path = 'src-tauri/gen/android/app/build.gradle.kts';
const source = readFileSync(path, 'utf8');
const buildTypes = '    buildTypes {';
const release = '        getByName("release") {';
if (!source.includes(buildTypes) || !source.includes(release)) {
  throw new Error('The generated Android Gradle template changed. Review its signing configuration.');
}
writeFileSync(path, source.replace(buildTypes, `    signingConfigs {
        create("courseRelease") {
            storeFile = file(System.getenv("RUNNER_TEMP") + "/ngc-upload.jks")
            storePassword = System.getenv("ANDROID_STORE_PASSWORD")
            keyAlias = System.getenv("ANDROID_KEY_ALIAS")
            keyPassword = System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
${buildTypes}`).replace(release, `${release}
            signingConfig = signingConfigs.getByName("courseRelease")`));
