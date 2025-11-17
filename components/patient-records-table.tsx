'use client'

import { DataTable } from '@/components/data-table'

const samplePatientData = [
  { id: 'P001', name: 'John Doe', age: 45, encrypted: 'Yes', status: 'Active' },
  { id: 'P002', name: 'Jane Smith', age: 38, encrypted: 'Yes', status: 'Active' },
  { id: 'P003', name: 'Robert Johnson', age: 52, encrypted: 'Yes', status: 'Archived' },
  { id: 'P004', name: 'Emily Davis', age: 29, encrypted: 'Yes', status: 'Active' },
  { id: 'P005', name: 'Michael Brown', age: 61, encrypted: 'Yes', status: 'Active' },
]

export function PatientRecordsTable() {
  const columns = [
    { key: 'id', label: 'Patient ID' },
    { key: 'name', label: 'Name' },
    { key: 'age', label: 'Age' },
    {
      key: 'encrypted',
      label: 'Encrypted',
      render: (value: string) => (
        <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            value === 'Active'
              ? 'bg-green-500/10 text-accent'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          {value}
        </span>
      ),
    },
  ]

  return <DataTable title="Patient Records" columns={columns} data={samplePatientData} />
}
