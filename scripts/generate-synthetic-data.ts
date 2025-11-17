import * as fs from 'fs'
import * as path from 'path'

interface PatientRecord {
  id: string
  name: string
  age: number
  gender: 'M' | 'F'
  medicalConditions: string[]
  vitals: {
    heartRate: number
    bloodPressure: string
    temperature: number
  }
  medications: string[]
}

const firstNames = ['John', 'Jane', 'Robert', 'Emily', 'Michael', 'Sarah', 'David', 'Jessica']
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis']
const conditions = ['Hypertension', 'Diabetes', 'Asthma', 'Arthritis', 'Depression', 'COPD', 'Anxiety', 'Obesity']
const medications = [
  'Lisinopril',
  'Metformin',
  'Albuterol',
  'Sertraline',
  'Atorvastatin',
  'Omeprazole',
  'Vitamin D',
  'Aspirin',
]

function generateRandomVitals() {
  return {
    heartRate: Math.floor(Math.random() * 40) + 60,
    bloodPressure: `${Math.floor(Math.random() * 40) + 100}/${Math.floor(Math.random() * 20) + 60}`,
    temperature: parseFloat((Math.random() * 1.5 + 97.5).toFixed(1)),
  }
}

function generatePatientRecord(id: number): PatientRecord {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  const numConditions = Math.floor(Math.random() * 3)
  const selectedConditions = []
  for (let i = 0; i < numConditions; i++) {
    selectedConditions.push(conditions[Math.floor(Math.random() * conditions.length)])
  }

  const numMedications = Math.floor(Math.random() * 4) + 1
  const selectedMedications = []
  for (let i = 0; i < numMedications; i++) {
    selectedMedications.push(medications[Math.floor(Math.random() * medications.length)])
  }

  return {
    id: `P${String(id).padStart(6, '0')}`,
    name: `${firstName} ${lastName}`,
    age: Math.floor(Math.random() * 50) + 18,
    gender: Math.random() > 0.5 ? 'M' : 'F',
    medicalConditions: selectedConditions,
    vitals: generateRandomVitals(),
    medications: selectedMedications,
  }
}

function generateSyntheticDataset(count: number): PatientRecord[] {
  const dataset: PatientRecord[] = []
  for (let i = 1; i <= count; i++) {
    dataset.push(generatePatientRecord(i))
  }
  return dataset
}

// Generate dataset
const dataset = generateSyntheticDataset(1000)

// Save to file
const outputPath = path.join(process.cwd(), 'public', 'synthetic-data.json')
fs.mkdirSync(path.dirname(outputPath), { recursive: true })
fs.writeFileSync(outputPath, JSON.stringify(dataset, null, 2))

console.log(`Generated ${dataset.length} synthetic patient records`)
console.log(`Saved to ${outputPath}`)
