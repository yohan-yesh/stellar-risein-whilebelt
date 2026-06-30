import ConnectWalletPage from "./ConnectWalletPage";
import WalletManager from "../Services/Wallets/WalletManager";

export default function App() {

  const handleConnect = async (
    provider: 'Freighter' | 'Albedo' | 'Rabet'
  ) => {

    const address =
      await WalletManager.connect(provider);

    console.log(address);
  };

  return (
    <ConnectWalletPage
      onConnect={handleConnect}
    />
  );
}