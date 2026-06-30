import { IWallet } from './IWallet';

declare global {
  interface Window {
    rabet?: {
      connect(): Promise<{ publicKey: string }>;
      getNetwork(): Promise<{ network: string; networkPassphrase: string }>;
    };
  }
}

export class RabetWallet implements IWallet {
  name = 'Rabet';
  private pubkey: string = '';

  async connect(): Promise<string> {
    if (!window.rabet) {
      throw new Error('Rabet wallet extension is not installed');
    }
    const result = await window.rabet.connect();
    this.pubkey = result.publicKey;
    return this.pubkey;
  }

  async getAddress(): Promise<string> {
    return this.pubkey;
  }

  async getNetwork(): Promise<string> {
    if (!window.rabet) {
      return 'mainnet';
    }
    try {
      const result = await window.rabet.getNetwork();
      return result.network;
    } catch {
      return 'mainnet';
    }
  }

  async signTransaction(transactionXdr: string, opts: { networkPassphrase: string; address: string }): Promise<string> {
    throw new Error('Rabet signTransaction is not supported yet. Please use Freighter or Albedo.');
  }
}
