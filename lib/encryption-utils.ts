import crypto from 'crypto'

export function hashData(data: string): string {
  return crypto.createHash('sha256').update(data).digest('hex')
}

export function generateEncryptionKey(algorithm: 'AES-256' | 'FHE-BFV' | 'FHE-CKKS'): string {
  const keyLength = algorithm === 'AES-256' ? 32 : 64
  return crypto.randomBytes(keyLength).toString('hex')
}

export interface EncryptedPayload {
  ciphertext: string
  iv: string
  algorithm: string
  timestamp: number
}

export function encryptAES256(data: string, key: string): EncryptedPayload {
  const iv = crypto.randomBytes(16).toString('hex')
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(key, 'hex'), Buffer.from(iv, 'hex'))
  let encrypted = cipher.update(data, 'utf8', 'hex')
  encrypted += cipher.final('hex')
  return {
    ciphertext: encrypted,
    iv,
    algorithm: 'AES-256',
    timestamp: Date.now(),
  }
}

export function decryptAES256(payload: EncryptedPayload, key: string): string {
  const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    Buffer.from(key, 'hex'),
    Buffer.from(payload.iv, 'hex')
  )
  let decrypted = decipher.update(payload.ciphertext, 'hex', 'utf8')
  decrypted += decipher.final('utf8')
  return decrypted
}

export function generateMerkleProof(data: string[]): string {
  // Simplified Merkle proof generation
  const leaves = data.map((d) => hashData(d))
  let layer = leaves
  while (layer.length > 1) {
    const nextLayer = []
    for (let i = 0; i < layer.length; i += 2) {
      const combined = (layer[i] + (layer[i + 1] || layer[i])).slice(0, 64)
      nextLayer.push(hashData(combined))
    }
    layer = nextLayer
  }
  return layer[0]
}

export function verifySHA256Hash(data: string, expectedHash: string): boolean {
  return hashData(data) === expectedHash
}
