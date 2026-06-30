import { IWallet } from "./IWallet";
import { FreighterWallet } from "./FreighterWallet";
import { AlbedoWallet } from "./AlbedoWallet";
import { RabetWallet } from "./RabetWallet";

class WalletManager {
  currentWallet: IWallet | null = null;

  async connect(provider: 'Freighter' | 'Albedo' | 'Rabet') {
    switch (provider) {
      case "Freighter":
        this.currentWallet = new FreighterWallet();
        break;
      case "Albedo":
        this.currentWallet = new AlbedoWallet();
        break;
      case "Rabet":
        this.currentWallet = new RabetWallet();
        break;
      default:
        throw new Error(`Unsupported wallet provider: ${provider}`);
    }

    return await this.currentWallet.connect();
  }

  getConnectedWallet(): IWallet | null {
    return this.currentWallet;
  }

  disconnect() {
    this.currentWallet = null;
  }
}

export default new WalletManager();