export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'swap';
  asset: string;
  fromAsset?: string;
  toAsset?: string;
  amount: number;
  fromAddress: string;
  toAddress: string;
  timestamp: string;
  status: 'success' | 'pending' | 'failed';
  hash: string;
  memo?: string;
  fee: number;
  ledger: number;
}

export interface Asset {
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  logoUrl?: string;
  apr?: string;
  issuer?: string;
  type?: 'native' | 'trustline';
}

export interface WalletState {
  connected: boolean;
  provider: 'Freighter' | 'Albedo' | 'Rabet' | null;
  address: string;
  network: 'mainnet' | 'testnet' | 'futurenet';
  autoReconnect: boolean;
  balances: {
    XLM: number;
    USDC: number;
    yXLM: number;
    AQUA: number;
  };
}

export type ViewState =
  | 'landing'
  | 'connect-wallet'
  | 'success-wallet'
  | 'dashboard'
  | 'assets'
  | 'swap'
  | 'history'
  | 'send-xlm'
  | 'review-transaction'
  | 'success-transaction'
  | 'transaction-details'
  | 'activity-analytics'
  | 'settings'
  | 'sync'
  | 'network'
  | 'security'
  | 'profile';
