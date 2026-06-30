export interface IWallet {
  name: string;

  connect(): Promise<string>;

  getAddress(): Promise<string>;

  getNetwork(): Promise<string>;

  signTransaction(transactionXdr: string, opts: { networkPassphrase: string; address: string }): Promise<string>;
}