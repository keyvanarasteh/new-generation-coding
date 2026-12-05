// Maintainer-only: exports the two Mac App Store signing identities in memory under a
// random password and pipes them to GitHub secrets. Nothing is printed or written.
// `--check` only confirms that both identities exist.
import Foundation
import Security

let repository = "keyvanarasteh/new-generation-coding"
let targets = [
    ("Apple Distribution: Keyvan Arasteh (85LMQ23WJC)", "MACOS_APP_STORE_APP_CERTIFICATE"),
    ("3rd Party Mac Developer Installer: Keyvan Arasteh (85LMQ23WJC)", "MACOS_APP_STORE_INSTALLER_CERTIFICATE"),
]

func fail(_ message: String) -> Never {
    FileHandle.standardError.write(Data((message + "\n").utf8))
    exit(1)
}

func identity(named name: String) -> SecIdentity {
    var result: CFTypeRef?
    let query: [CFString: Any] = [kSecClass: kSecClassIdentity, kSecMatchLimit: kSecMatchLimitAll, kSecReturnRef: true]
    let status = SecItemCopyMatching(query as CFDictionary, &result)
    guard status == errSecSuccess, let identities = result as? [SecIdentity] else {
        fail("Could not list signing identities (\(status)).")
    }
    for candidate in identities {
        var certificate: SecCertificate?
        var commonName: CFString?
        guard SecIdentityCopyCertificate(candidate, &certificate) == errSecSuccess, let found = certificate,
              SecCertificateCopyCommonName(found, &commonName) == errSecSuccess,
              commonName as String? == name else { continue }
        return candidate
    }
    fail("Keychain has no identity named \(name).")
}

func setSecret(_ name: String, _ value: Data) {
    let process = Process()
    let input = Pipe()
    process.executableURL = URL(fileURLWithPath: "/usr/bin/env")
    process.arguments = ["gh", "secret", "set", name, "--repo", repository, "--env", "native-release"]
    process.standardInput = input
    do {
        try process.run()
        try input.fileHandleForWriting.write(contentsOf: value)
        try input.fileHandleForWriting.close()
    } catch {
        fail("Could not run gh for \(name): \(error.localizedDescription)")
    }
    process.waitUntilExit()
    if process.terminationStatus != 0 { fail("gh could not set \(name).") }
}

let identities = targets.map { (identity(named: $0.0), $0.1) }
if CommandLine.arguments.contains("--check") {
    print("Both signing identities are available.")
    exit(0)
}

// Export both before storing anything, so a refused prompt leaves GitHub unchanged.
let exports: [(String, Data, String)] = identities.map { signer, secret in
    var random = [UInt8](repeating: 0, count: 32)
    guard SecRandomCopyBytes(kSecRandomDefault, random.count, &random) == errSecSuccess else {
        fail("Could not create an export password.")
    }
    let password = Data(random).base64EncodedString()
    let passphrase = Unmanaged.passRetained(password as CFString as CFTypeRef)
    defer { passphrase.release() }
    var parameters = SecItemImportExportKeyParameters()
    parameters.version = UInt32(SEC_KEY_IMPORT_EXPORT_PARAMS_VERSION)
    parameters.passphrase = passphrase
    var data: CFData?
    let status = SecItemExport(signer, .formatPKCS12, [], &parameters, &data)
    guard status == errSecSuccess, let exported = data as Data? else {
        fail("Keychain refused the export for \(secret) (\(status)).")
    }
    return (secret, exported, password)
}
for (secret, exported, password) in exports {
    setSecret(secret, Data(exported.base64EncodedString().utf8))
    setSecret(secret + "_PASSWORD", Data(password.utf8))
}
