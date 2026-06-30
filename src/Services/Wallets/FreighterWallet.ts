import {
    getAddress,
    getNetwork,
    isConnected,
    requestAccess,
    signTransaction
} from "@stellar/freighter-api";

import { IWallet } from "./IWallet";

export class FreighterWallet implements IWallet {

    name = "Freighter";

    async connect() {

        const result = await requestAccess();

        if (result.error) {
            throw new Error(result.error);
        }

        return result.address;
    }

    async getAddress() {
        const result = await getAddress();
        return result.address;
    }

    async getNetwork() {
        const result = await getNetwork();
        return result.network;
    }

    async signTransaction(transactionXdr: string, opts: { networkPassphrase: string; address: string }): Promise<string> {
        const result = await signTransaction(transactionXdr, {
            networkPassphrase: opts.networkPassphrase,
            address: opts.address
        });
        if (result.error) {
            throw new Error(result.error);
        }
        return result.signedTxXdr;
    }
}