import { Transaction } from '../types';

/**
 * Maps a Stellar network name to the corresponding Horizon API base URL.
 */
function getHorizonUrl(network: 'mainnet' | 'testnet' | 'futurenet'): string {
  switch (network) {
    case 'testnet':
      return 'https://horizon-testnet.stellar.org';
    case 'futurenet':
      return 'https://horizon-futurenet.stellar.org';
    default:
      return 'https://horizon.stellar.org';
  }
}

/**
 * Converts an ISO date string to a human-readable relative time string.
 */
function formatRelativeTime(isoDate: string): string {
  const now = Date.now();
  const then = new Date(isoDate).getTime();
  const diffMs = now - then;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;

  return new Date(isoDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Extracts the asset symbol string from a Horizon operation record.
 */
function getAssetSymbol(op: any, prefix = ''): string {
  const typeKey = prefix ? `${prefix}asset_type` : 'asset_type';
  const codeKey = prefix ? `${prefix}asset_code` : 'asset_code';

  if (op[typeKey] === 'native') return 'XLM';
  return op[codeKey] || 'UNKNOWN';
}

export interface FetchTransactionsOptions {
  address: string;
  network: 'mainnet' | 'testnet' | 'futurenet';
  limit?: number;
}

/**
 * Fetches recent operations for a Stellar account from the Horizon API
 * and converts them into the app's Transaction interface.
 */
export async function fetchRecentTransactions({
  address,
  network,
  limit = 20,
}: FetchTransactionsOptions): Promise<Transaction[]> {
  const baseUrl = getHorizonUrl(network);
  const url = `${baseUrl}/accounts/${address}/operations?order=desc&limit=${limit}`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      // Account not found / not funded — return empty
      return [];
    }
    throw new Error(`Horizon API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const records: any[] = data._embedded?.records || [];

  const transactions: Transaction[] = [];

  for (const op of records) {
    const tx = mapOperationToTransaction(op, address);
    if (tx) {
      transactions.push(tx);
    }
  }

  return transactions;
}

/**
 * Maps a single Horizon operation record to our Transaction type.
 * Returns null for operation types we don't display.
 */
function mapOperationToTransaction(op: any, userAddress: string): Transaction | null {
  const baseFields = {
    id: op.id || op.transaction_hash || `op-${Date.now()}-${Math.random()}`,
    timestamp: formatRelativeTime(op.created_at),
    status: op.transaction_successful !== false ? 'success' as const : 'failed' as const,
    hash: op.transaction_hash || '',
    fee: 0.00001, // Stellar base fee
    ledger: op.ledger || 0,
    memo: undefined as string | undefined,
  };

  switch (op.type) {
    case 'payment': {
      const isSent = op.from === userAddress;
      const asset = getAssetSymbol(op);
      const amount = parseFloat(op.amount) || 0;

      return {
        ...baseFields,
        type: isSent ? 'send' : 'receive',
        asset,
        amount,
        fromAddress: op.from || '',
        toAddress: op.to || '',
      };
    }

    case 'path_payment_strict_send':
    case 'path_payment_strict_receive': {
      // These are swap / path payment operations
      const fromAsset = getAssetSymbol(op, 'source_');
      const toAsset = getAssetSymbol(op);
      const amount = parseFloat(op.amount) || 0;
      const isSelfSwap = op.from === op.to;

      if (isSelfSwap) {
        return {
          ...baseFields,
          type: 'swap',
          asset: toAsset,
          fromAsset,
          toAsset,
          amount,
          fromAddress: op.from || '',
          toAddress: op.to || '',
        };
      }

      // Cross-account path payment — treat as send/receive
      const isSent = op.from === userAddress;
      return {
        ...baseFields,
        type: isSent ? 'send' : 'receive',
        asset: isSent ? fromAsset : toAsset,
        fromAsset,
        toAsset,
        amount: isSent ? parseFloat(op.source_amount) || amount : amount,
        fromAddress: op.from || '',
        toAddress: op.to || '',
      };
    }

    case 'create_account': {
      const isSent = op.funder === userAddress;
      const amount = parseFloat(op.starting_balance) || 0;

      return {
        ...baseFields,
        type: isSent ? 'send' : 'receive',
        asset: 'XLM',
        amount,
        fromAddress: op.funder || '',
        toAddress: op.account || '',
      };
    }

    case 'account_merge': {
      // Merging into another account is like sending the entire balance
      const isSent = op.account === userAddress;
      return {
        ...baseFields,
        type: isSent ? 'send' : 'receive',
        asset: 'XLM',
        amount: 0, // amount not directly available
        fromAddress: op.account || '',
        toAddress: op.into || '',
      };
    }

    default:
      // For operations like manage_offer, change_trust, set_options, etc.
      // we skip them — they're not payment/swap transactions
      return null;
  }
}
