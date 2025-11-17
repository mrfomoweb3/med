# MedVault Analytics - FHEVM Healthcare Dashboard

A privacy-preserving encrypted healthcare analytics platform built with Fully Homomorphic Encryption (FHEVM) for secure, encrypted data analysis.

## Features

- **FHEVM-Powered Encryption**: Fully Homomorphic Encryption for queries on encrypted data (not yet connected)
- **Healthcare Dashboard**: Real-time analytics and patient data visualization
- **Smart Contract Integration**: Blockchain-based audit logs and data verification
- **Synthetic Data Generation**: Test data generators for development
- **Audit Logging**: Comprehensive security event tracking
- **Query Builder**: Execute queries on encrypted healthcare data
- **Multi-Algorithm Support**: AES-256, FHE-BFV, and FHE-CKKS encryption

## Quick Start

### Installation

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### Running the Application

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Generating Synthetic Data

\`\`\`bash
npm run generate:data
npm run seed:encrypted
\`\`\`

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx              # Main dashboard
│   ├── security/page.tsx     # Security & encryption controls
│   ├── admin/page.tsx        # Administration panel
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles with theme
├── components/
│   ├── dashboard.tsx         # Dashboard component
│   ├── analytics-grid.tsx    # Analytics grid layout
│   ├── audit-log.tsx         # Audit log viewer
│   ├── query-builder.tsx     # FHEVM query builder
│   ├── data-generator-panel.tsx
│   └── ui/                   # shadcn/ui components
├── hooks/
│   ├── use-fhevm-contract.ts   # FHEVM contract hook
│   ├── use-data-encryption.ts  # Encryption operations
│   └── use-wallet-connection.ts # Web3 wallet integration
├── lib/
│   ├── encryption-utils.ts   # Cryptographic utilities
│   └── analytics-utils.ts    # Analytics functions
└── scripts/
    ├── generate-synthetic-data.ts
    └── seed-encrypted-data.ts
\`\`\`

## Key Components

### Dashboard (`/`)
Main analytics dashboard with KPI metrics, patient trends, encryption status, and system performance metrics.

### Security (`/security`)
Query builder for executing operations on encrypted data with audit logging of all access.

### Administration (`/admin`)
Data generator panel and system configuration for encryption algorithms, retention policies, and backup settings.

## Smart Contracts Integration

The platform integrates with FHEVM smart contracts for:
- Storing encrypted data on-chain
- Executing queries on encrypted data
- Verifying data integrity
- Maintaining audit trails

## Encryption

Supported algorithms:
- **AES-256**: Standard symmetric encryption
- **FHE-BFV**: Fully Homomorphic Encryption (integer operations)
- **FHE-CKKS**: Approximate Homomorphic Encryption (floating-point operations)

## Deployment

### Vercel Deployment

\`\`\`bash
vercel deploy
\`\`\`

### Environment Variables

\`\`\`env
NEXT_PUBLIC_FHEVM_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_RPC_URL=https://...
DATABASE_URL=postgresql://...
\`\`\`

### Docker Deployment

\`\`\`bash
docker build -t medvault-analytics .
docker run -p 3000:3000 medvault-analytics
\`\`\`

## Testnet Configuration

- **Network**: Sepolia Testnet
- **Chain ID**: 11155111
- **RPC Endpoint**: https://sepolia.infura.io/v3/YOUR_API_KEY

## Development

### Technologies Used
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- Lucide Icons
- ethers.js (for Web3 integration)

### Adding New Features

1. Create components in `components/`
2. Add hooks in `hooks/` for state management
3. Integrate with smart contracts via `use-fhevm-contract.ts`
4. Update the dashboard layout as needed

## Security Considerations

- All patient data is encrypted end-to-end
- Queries execute on encrypted data without decryption
- Audit logs track all data access
- Smart contracts verify data integrity
- Row-level security policies enforced

## API Reference

### useFhevmContract
\`\`\`tsx
const {
  contractState,
  connectContract,
  storeEncryptedData,
  queryEncryptedData,
  verifyDataIntegrity,
  encryptedData,
} = useFhevmContract()
\`\`\`

### useDataEncryption
\`\`\`tsx
const {
  encryptPatientData,
  decryptWithProof,
  getEncryptionMetrics,
  encryptionHistory,
} = useDataEncryption()
\`\`\`

### useWalletConnection
\`\`\`tsx
const {
  wallet,
  connectWallet,
  disconnectWallet,
  switchNetwork,
} = useWalletConnection()
\`\`\`

## Troubleshooting

### Connection Issues
- Verify RPC endpoint is accessible
- Check wallet is connected to correct network
- Ensure contract address is valid

### Data Not Appearing
- Generate synthetic data: `npm run generate:data`
- Check browser console for errors
- Verify encryption parameters

## License

MIT

## Support

For issues and questions, please open a GitHub issue or contact support@medvault.io
