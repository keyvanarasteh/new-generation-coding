import { execFileSync } from 'node:child_process';

export const buildNumberPattern = /^\d+(?:\.\d+){0,2}$/;
const maxBuffer = 8 * 1024 * 1024;

export function verifyIosPackage(path, { bundleId, version, buildNumber, requireExportDeclaration }) {
  const entries = execFileSync('unzip', ['-Z1', path], { encoding: 'utf8', maxBuffer });
  const info = entries.split(/\r?\n/).filter((entry) => /^Payload\/[^/]+\.app\/Info\.plist$/.test(entry));
  if (info.length !== 1) throw new Error('Expected exactly one top-level app in the IPA.');
  const manifest = info[0].replace(/Info\.plist$/, 'PrivacyInfo.xcprivacy');
  if (requireExportDeclaration && !entries.split(/\r?\n/).includes(manifest)) {
    throw new Error('The IPA has no privacy manifest.');
  }
  const plist = execFileSync('unzip', ['-p', path, info[0]], { maxBuffer });
  const normalized = execFileSync('plutil', ['-convert', 'json', '-o', '-', '-'], {
    input: plist, encoding: 'utf8', maxBuffer,
  });
  const attributes = JSON.parse(normalized);
  if (attributes.CFBundleIdentifier !== bundleId || attributes.CFBundleShortVersionString !== version ||
      !buildNumberPattern.test(attributes.CFBundleVersion ?? '') ||
      !/^iphoneos$/i.test(attributes.CFBundleSupportedPlatforms?.[0] ?? attributes.DTPlatformName ?? '') ||
      (buildNumber && attributes.CFBundleVersion !== buildNumber)) {
    throw new Error('The IPA bundle identifier, version, build number, or platform does not match this release.');
  }
  if (requireExportDeclaration && attributes.ITSAppUsesNonExemptEncryption !== false) {
    throw new Error('The IPA must declare ITSAppUsesNonExemptEncryption as false.');
  }
  return attributes.CFBundleVersion;
}
