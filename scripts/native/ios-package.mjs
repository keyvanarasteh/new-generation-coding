import { execFileSync } from 'node:child_process';

export const buildNumberPattern = /^\d+(?:\.\d+){0,2}$/;

export function verifyIosPackage(path, { bundleId, version, buildNumber }) {
  const entries = execFileSync('unzip', ['-Z1', path], { encoding: 'utf8' });
  const info = entries.split(/\r?\n/).filter((entry) => /^Payload\/[^/]+\.app\/Info\.plist$/.test(entry));
  if (info.length !== 1) throw new Error('Expected exactly one top-level app in the IPA.');
  const plist = execFileSync('unzip', ['-p', path, info[0]]);
  const normalized = execFileSync('plutil', ['-convert', 'json', '-o', '-', '-'], { input: plist, encoding: 'utf8' });
  const attributes = JSON.parse(normalized);
  if (attributes.CFBundleIdentifier !== bundleId || attributes.CFBundleShortVersionString !== version ||
      !buildNumberPattern.test(attributes.CFBundleVersion ?? '') ||
      !/^iphoneos$/i.test(attributes.CFBundleSupportedPlatforms?.[0] ?? attributes.DTPlatformName ?? '') ||
      (buildNumber && attributes.CFBundleVersion !== buildNumber)) {
    throw new Error('The IPA bundle identifier, version, build number, or platform does not match this release.');
  }
  return attributes.CFBundleVersion;
}
