import albedo from '@albedo-link/intent';
import { IWallet } from './IWallet';

export class AlbedoWallet implements IWallet {
  name = 'Albedo';
  private pubkey: string = '';

  async connect(): Promise<string> {
    const result = await albedo.publicKey({
      token: 'stellarflow_connect_auth'
    });
    this.pubkey = result.pubkey;
    return this.pubkey;
  }

  async getAddress(): Promise<string> {
    return this.pubkey;
  }

  async getNetwork(): Promise<string> {
    // Albedo works with specified networks per request. Defaulting to mainnet.
    return 'mainnet';
  }

  async signTransaction(transactionXdr: string, opts: { networkPassphrase: string }): Promise<string> {
    const result = await albedo.tx({
      xdr: transactionXdr,
      network: opts.networkPassphrase
    });
    return result.signed_envelope_xdr;
  }
}
