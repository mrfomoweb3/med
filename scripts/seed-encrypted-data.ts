import { generateEncryptionKey, hashData } from '../lib/encryption-utils'

interface EncryptedDataEntry {
  originalHash: string
  encryptedHash: string
  algorithm: string
  timestamp: string
  metadata: Record<string, any>
}

const algorithms = ['AES-256', 'FHE-BFV', 'FHE-CKKS']

function generateEncryptedData(count: number): EncryptedDataEntry[] {
  const entries: EncryptedDataEntry[] = []

  for (let i = 0; i < count; i++) {
    const algorithm = algorithms[Math.floor(Math.random() * algorithms.length)]
    const data = `Patient data record ${i}`
    const originalHash = hashData(data)
    const encryptionKey = generateEncryptionKey(algorithm as any)
    const encryptedHash = hashData(encryptionKey + originalHash)

    entries.push({
      originalHash,
      encryptedHash,
      algorithm,
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      metadata: {
        patientId: `P${String(Math.floor(Math.random() * 10000)).padStart(6, '0')}`,
        recordType: ['Vital Signs', 'Lab Results', 'Imaging', 'Notes'][Math.floor(Math.random() * 4)],
        provider: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown'][Math.floor(Math.random() * 4)]}`,
      },
    })
  }

  return entries
}

console.log('Generating encrypted data entries...')
const encryptedData = generateEncryptedData(500)
console.log(`Generated ${encryptedData.length} encrypted data entries`)
console.log('Sample entry:', JSON.stringify(encryptedData[0], null, 2))
