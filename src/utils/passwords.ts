import * as Crypto from "expo-crypto"

// Le sel est un texte aléatoire propre à chaque compte :
// deux utilisateurs avec le même mot de passe auront deux hash différents
export function createSalt(): string {
    return Crypto.randomUUID()
}

// Le hash SHA-256 ne permet pas de retrouver le mot de passe
export function hashPassword(password: string, salt: string): Promise<string> {
    return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, salt + password)
}
