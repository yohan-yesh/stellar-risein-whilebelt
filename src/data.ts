import { Asset, Transaction } from './types';

export const INITIAL_ASSETS: Asset[] = [
  {
    symbol: 'XLM',
    name: 'Stellar Lumens',
    balance: 14280.45,
    usdValue: 0.142,
    type: 'native'
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    balance: 2450.00,
    usdValue: 1.00,
    issuer: 'Centre.io',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaylEwEl_tiX9ruGgPULEKbJyBT9hKc4yCLfXOM0_JsOF1wdHMkJ7itAhw2ugHUFqO98UrpO5WzsID248T-AeXGTLSrV2u_I_ng32wlOGwCkjz0DOKVl_d7NOIgermVAqSGdjgFo-npNOj-t1l7LjojcWjvfrjST9nrfBW85Z2Wcf4Gk4LhKUaR8dXgMgmj3dwP12KGiZS1bZt0lxEl5KjJAGxZdnVrrZUO787fRYD77cKsVzxEWitGSo2m0pRuyWRsIcf3SsV7iM',
    type: 'trustline'
  },
  {
    symbol: 'yXLM',
    name: 'Yield Stellar',
    balance: 5000.00,
    usdValue: 0.142,
    apr: '5.2% APY',
    issuer: 'Ultra Stellar',
    type: 'trustline'
  },
  {
    symbol: 'AQUA',
    name: 'Aquarius',
    balance: 125000.00,
    usdValue: 0.0015,
    issuer: 'Aquarius.io',
    type: 'trustline'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx1',
    type: 'swap',
    asset: 'XLM',
    fromAsset: 'USDC',
    toAsset: 'XLM',
    amount: 1420.00,
    fromAddress: 'GB7D...4K9L',
    toAddress: 'GB7D...4K9L',
    timestamp: '2 mins ago',
    status: 'success',
    hash: '4a9fe9212c4b12a8f09d6e5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a',
    fee: 0.00001,
    ledger: 48291043
  },
  {
    id: 'tx2',
    type: 'send',
    asset: 'XLM',
    amount: 500.00,
    fromAddress: 'GB7D...4K9L',
    toAddress: 'GDTB...L6X2',
    timestamp: '1 hour ago',
    status: 'failed',
    hash: '8a9fe312fc4b12a8f09d6e5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a',
    fee: 0.00001,
    ledger: 48291040,
    memo: 'Rent Payment'
  },
  {
    id: 'tx3',
    type: 'receive',
    asset: 'USDC',
    amount: 250.00,
    fromAddress: 'GA73...N8R4',
    toAddress: 'GB7D...4K9L',
    timestamp: '3 hours ago',
    status: 'pending',
    hash: '3a9fe567fc4b12a8f09d6e5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a',
    fee: 0.00001,
    ledger: 48291041
  },
  {
    id: 'tx4',
    type: 'send',
    asset: 'XLM',
    amount: 12.50,
    fromAddress: 'GB7D...4K9L',
    toAddress: 'GD3K...9W2M',
    timestamp: 'Yesterday',
    status: 'success',
    hash: '2a9fe040fc4b12a8f09d6e5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a',
    fee: 0.00001,
    ledger: 48291039,
    memo: 'Coffee'
  }
];

export const MOCK_LEDGERS = [
  { sequence: 48291043, ops: 412, txns: 84, closedAt: '2s ago', status: 'SUCCESS' },
  { sequence: 48291042, ops: 289, txns: 61, closedAt: '7s ago', status: 'SUCCESS' },
  { sequence: 48291041, ops: 567, txns: 122, closedAt: '12s ago', status: 'SUCCESS' },
  { sequence: 48291040, ops: 102, txns: 24, closedAt: '17s ago', status: 'SUCCESS' },
  { sequence: 48291039, ops: 345, txns: 76, closedAt: '22s ago', status: 'SUCCESS' }
];

export function formatAddress(address: string): string {
  if (address.length <= 12) return address;
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

export function formatHash(hash: string): string {
  if (hash.length <= 12) return hash;
  return `${hash.slice(0, 4)}...${hash.slice(-4)}`;
}
