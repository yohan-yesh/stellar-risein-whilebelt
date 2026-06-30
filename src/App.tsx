import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewState, WalletState, Asset, Transaction } from './types';
import { INITIAL_ASSETS, INITIAL_TRANSACTIONS } from './data';
import { fetchRecentTransactions } from './Services/HorizonService';
import {
  TransactionBuilder,
  Account,
  Asset as StellarAsset,
  Operation,
  Networks,
  Memo
} from '@stellar/stellar-sdk';
import LandingPage from './components/LandingPage';
import ConnectWalletPage from './components/ConnectWalletPage';
import SuccessWalletPage from './components/SuccessWalletPage';
import DashboardPage from './components/DashboardPage';
import AssetsPage from './components/AssetsPage';
import SwapPage from './components/SwapPage';
import HistoryPage from './components/HistoryPage';
import SendXlmPage from './components/SendXlmPage';
import ReviewTransactionPage from './components/ReviewTransactionPage';
import SuccessTransactionPage from './components/SuccessTransactionPage';
import TransactionDetailsPage from './components/TransactionDetailsPage';
import ActivityAnalytics from './components/ActivityAnalytics';
import SyncPage from './components/SyncPage';
import WalletManager from './Services/Wallets/WalletManager';
import {
  RefreshCw,
  LayoutDashboard,
  Coins,
  ArrowLeftRight,
  History,
  Settings,
  Menu,
  X,
  Star,
  Activity,
  Globe,
  Shield,
  User,
  LogOut
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Core state: Wallet profile
  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    provider: null,
    address: '',
    network: 'mainnet',
    autoReconnect: true,
    balances: {
      XLM: 0,
      USDC: 0,
      yXLM: 0,
      AQUA: 0,
    },
  });

  // Dynamic asset allocations derived from current states
  const [assets, setAssets] = useState<Asset[]>(
    INITIAL_ASSETS.map((asset) => {
      const liveBal = wallet.balances[asset.symbol as keyof typeof wallet.balances] ?? asset.balance;
      return { ...asset, balance: liveBal };
    })
  );

  // Dynamic transactions logs
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [horizonTransactions, setHorizonTransactions] = useState<Transaction[]>([]);
  const [localTransactions, setLocalTransactions] = useState<Transaction[]>([]);
  const [loadingTransactions, setLoadingTransactions] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  // Send transfer state details
  const [sendSummary, setSendSummary] = useState({
    recipient: '',
    amount: 0,
    memo: '',
    assetSymbol: 'XLM',
  });

  // Synchronize assets values with main wallet counters
  const syncAssetsFromBalances = (balances: typeof wallet.balances) => {
    setAssets((prev) =>
      prev.map((asset) => ({
        ...asset,
        balance: balances[asset.symbol as keyof typeof balances] ?? asset.balance,
      }))
    );
  };

  // Auto-reconnect session on mount
  useEffect(() => {
    const savedProvider = localStorage.getItem('stellarflow_wallet_provider') as 'Freighter' | 'Albedo' | 'Rabet' | null;
    if (savedProvider) {
      const autoConnect = async () => {
        try {
          const address = await WalletManager.connect(savedProvider);
          let network: 'mainnet' | 'testnet' | 'futurenet' = 'mainnet';
          const connectedWallet = WalletManager.getConnectedWallet();
          if (connectedWallet) {
            try {
              const net = await connectedWallet.getNetwork();
              const lowerNet = net.toLowerCase();
              if (lowerNet.includes('test')) {
                network = 'testnet';
              } else if (lowerNet.includes('future')) {
                network = 'futurenet';
              }
            } catch (netErr) {
              console.warn("Could not retrieve wallet network during auto-connect", netErr);
            }
          }
          setWallet((prev) => ({
            ...prev,
            connected: true,
            provider: savedProvider,
            address,
            network,
          }));
          setView('dashboard');
        } catch (error) {
          console.warn("Auto-connect failed:", error);
          localStorage.removeItem('stellarflow_wallet_provider');
        }
      };
      autoConnect();
    }
  }, []);

  // Effect to fetch and sync wallet balances when address or network changes
  useEffect(() => {
    if (!wallet.connected || !wallet.address) return;

    let active = true;
    const fetchBalances = async () => {
      try {
        const horizonUrl = wallet.network === 'testnet'
          ? `https://horizon-testnet.stellar.org/accounts/${wallet.address}`
          : wallet.network === 'futurenet'
            ? `https://horizon-futurenet.stellar.org/accounts/${wallet.address}`
            : `https://horizon.stellar.org/accounts/${wallet.address}`;

        const response = await fetch(horizonUrl);
        if (!active) return;

        if (response.ok) {
          const data = await response.json();
          const balancesList = data.balances || [];

          let xlmVal = 0;
          let usdcVal = 0;
          let yXlmVal = 0;
          let aquaVal = 0;

          const knownAssetMetadata: Record<string, { name: string; usdValue: number; apr?: string; logoUrl?: string; issuer?: string }> = {
            XLM: { name: 'Stellar Lumens', usdValue: 0.142 },
            USDC: {
              name: 'USD Coin',
              usdValue: 1.00,
              issuer: 'Centre.io',
              logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaylEwEl_tiX9ruGgPULEKbJyBT9hKc4yCLfXOM0_JsOF1wdHMkJ7itAhw2ugHUFqO98UrpO5WzsID248T-AeXGTLSrV2u_I_ng32wlOGwCkjz0DOKVl_d7NOIgermVAqSGdjgFo-npNOj-t1l7LjojcWjvfrjST9nrfBW85Z2Wcf4Gk4LhKUaR8dXgMgmj3dwP12KGiZS1bZt0lxEl5KjJAGxZdnVrrZUO787fRYD77cKsVzxEWitGSo2m0pRuyWRsIcf3SsV7iM'
            },
            yXLM: { name: 'Yield Stellar', usdValue: 0.142, apr: '5.2% APY', issuer: 'Ultra Stellar' },
            AQUA: { name: 'Aquarius', usdValue: 0.0015, issuer: 'Aquarius.io' }
          };

          const newAssets: Asset[] = [];

          for (const item of balancesList) {
            const val = parseFloat(item.balance) || 0;
            const isNative = item.asset_type === 'native';
            const symbol = isNative ? 'XLM' : (item.asset_code || 'UNKNOWN');
            const issuer = isNative ? undefined : item.asset_issuer;

            if (symbol === 'XLM') xlmVal = val;
            else if (symbol === 'USDC') usdcVal = val;
            else if (symbol === 'yXLM') yXlmVal = val;
            else if (symbol === 'AQUA') aquaVal = val;

            const metadata = knownAssetMetadata[symbol];
            newAssets.push({
              symbol,
              name: metadata ? metadata.name : `${symbol} Token`,
              balance: val,
              usdValue: metadata ? metadata.usdValue : 0,
              logoUrl: metadata?.logoUrl,
              apr: metadata?.apr,
              issuer: issuer || metadata?.issuer,
              type: isNative ? 'native' : 'trustline',
            });
          }

          // Ensure XLM is always present at the beginning
          if (!newAssets.some(a => a.symbol === 'XLM')) {
            newAssets.unshift({
              symbol: 'XLM',
              name: 'Stellar Lumens',
              balance: 0,
              usdValue: 0.142,
              type: 'native'
            });
          }

          // Sort XLM first, then others
          newAssets.sort((a, b) => {
            if (a.symbol === 'XLM') return -1;
            if (b.symbol === 'XLM') return 1;
            return b.balance * b.usdValue - a.balance * a.usdValue;
          });

          const newBalances = {
            XLM: xlmVal,
            USDC: usdcVal,
            yXLM: yXlmVal,
            AQUA: aquaVal,
          };

          setWallet((prev) => ({
            ...prev,
            balances: newBalances,
          }));
          setAssets(newAssets);
        } else if (response.status === 404) {
          // Account not funded yet
          const newBalances = { XLM: 0, USDC: 0, yXLM: 0, AQUA: 0 };
          setWallet((prev) => ({
            ...prev,
            balances: newBalances,
          }));
          setAssets([
            {
              symbol: 'XLM',
              name: 'Stellar Lumens',
              balance: 0,
              usdValue: 0.142,
              type: 'native'
            }
          ]);
        }
      } catch (err) {
        console.error("Failed to fetch wallet balances from Horizon:", err);
      }
    };

    fetchBalances();

    return () => {
      active = false;
    };
  }, [wallet.connected, wallet.address, wallet.network]);

  // Effect to fetch real transactions from Horizon when wallet connects
  useEffect(() => {
    if (!wallet.connected || !wallet.address) {
      setHorizonTransactions([]);
      setLoadingTransactions(false);
      return;
    }

    let active = true;
    const loadTransactions = async () => {
      setLoadingTransactions(true);
      try {
        const txs = await fetchRecentTransactions({
          address: wallet.address,
          network: wallet.network,
          limit: 20,
        });
        if (active) {
          setHorizonTransactions(txs);
        }
      } catch (err) {
        console.error('Failed to fetch transactions from Horizon:', err);
      } finally {
        if (active) {
          setLoadingTransactions(false);
        }
      }
    };

    loadTransactions();

    return () => {
      active = false;
    };
  }, [wallet.connected, wallet.address, wallet.network]);

  // Merge local transactions (swaps/sends done in-app) with Horizon transactions
  useEffect(() => {
    setTransactions([...localTransactions, ...horizonTransactions]);
  }, [localTransactions, horizonTransactions]);

  // Real provider connection trigger
  const handleConnectWallet = async (provider: 'Freighter' | 'Albedo' | 'Rabet') => {
    try {
      const address = await WalletManager.connect(provider);
      let network: 'mainnet' | 'testnet' | 'futurenet' = 'mainnet';
      const connectedWallet = WalletManager.getConnectedWallet();
      if (connectedWallet) {
        try {
          const net = await connectedWallet.getNetwork();
          const lowerNet = net.toLowerCase();
          if (lowerNet.includes('test')) {
            network = 'testnet';
          } else if (lowerNet.includes('future')) {
            network = 'futurenet';
          }
        } catch (netErr) {
          console.warn("Could not retrieve wallet network, defaulting to mainnet", netErr);
        }
      }

      const updatedWallet: WalletState = {
        ...wallet,
        connected: true,
        provider,
        address,
        network,
      };
      setWallet(updatedWallet);
      localStorage.setItem('stellarflow_wallet_provider', provider);
      setView('success-wallet');
    } catch (error: any) {
      console.error("Failed to connect wallet:", error);
      alert(`Failed to connect to ${provider} wallet: ${error.message || error}`);
    }
  };

  // Disconnect secure handler
  const handleDisconnectWallet = () => {
    WalletManager.disconnect();
    localStorage.removeItem('stellarflow_wallet_provider');
    setWallet({
      connected: false,
      provider: null,
      address: '',
      network: 'mainnet',
      autoReconnect: true,
      balances: {
        XLM: 14280.45,
        USDC: 2450.00,
        yXLM: 5000.00,
        AQUA: 125000.00,
      },
    });
    setAssets(INITIAL_ASSETS);
    setLocalTransactions([]);
    setHorizonTransactions([]);
    setTransactions([]);
    setView('landing');
  };

  const handleUpdateWallet = (updates: Partial<WalletState>) => {
    setWallet((prev) => {
      const next = { ...prev, ...updates };
      return next;
    });
  };

  // Swapping Success Execution State updates
  const handleSwapSuccess = (fromSymbol: string, toSymbol: string, amount: number, receivedAmount: number) => {
    // Update local balances counters
    const nextBalances = {
      ...wallet.balances,
      [fromSymbol]: Math.max(0, wallet.balances[fromSymbol as keyof typeof wallet.balances] - amount),
      [toSymbol]: wallet.balances[toSymbol as keyof typeof wallet.balances] + receivedAmount,
    };

    setWallet((prev) => ({
      ...prev,
      balances: nextBalances,
    }));

    syncAssetsFromBalances(nextBalances);

    // Inject Swap transaction ledger item
    const newTx: Transaction = {
      id: `tx-swap-${Date.now()}`,
      type: 'swap',
      asset: toSymbol,
      fromAsset: fromSymbol,
      toAsset: toSymbol,
      amount: receivedAmount,
      fromAddress: wallet.address || 'Self Address',
      toAddress: wallet.address || 'Self Address',
      timestamp: 'Just now',
      status: 'success',
      hash: Math.random().toString(16).substring(2, 64),
      fee: 0.00001,
      ledger: 48291044,
    };

    setLocalTransactions((prev) => [newTx, ...prev]);
  };

  // Build Transaction Send Configuration
  const handlePrepareSend = (recipient: string, amount: number, memo?: string, assetSymbol = 'XLM') => {
    setSendSummary({ recipient, amount, memo: memo || '', assetSymbol });
    setView('review-transaction');
  };

  // Finalize dispatch outbound transfer transaction
  const handleConfirmSend = async () => {
    if (!wallet.connected || !wallet.address) {
      throw new Error('Wallet not connected');
    }

    const connectedWallet = WalletManager.getConnectedWallet();
    if (!connectedWallet) {
      throw new Error('Connected wallet instance not found');
    }

    const sym = sendSummary.assetSymbol;
    const debitAmount = sendSummary.amount;
    const recipient = sendSummary.recipient;
    const memo = sendSummary.memo;

    const horizonUrl = wallet.network === 'testnet'
      ? 'https://horizon-testnet.stellar.org'
      : wallet.network === 'futurenet'
        ? 'https://horizon-futurenet.stellar.org'
        : 'https://horizon.stellar.org';

    // 1. Load account sequence number
    const accountResponse = await fetch(`${horizonUrl}/accounts/${wallet.address}`);
    if (!accountResponse.ok) {
      if (accountResponse.status === 404) {
        throw new Error('Your Stellar account is not funded yet. Fund it with some XLM first.');
      }
      throw new Error(`Failed to load account sequence from Horizon: ${accountResponse.statusText}`);
    }
    const accountData = await accountResponse.json();
    const sequence = accountData.sequence;

    // 2. Determine network passphrase
    const networkPassphrase = wallet.network === 'testnet'
      ? Networks.TESTNET
      : wallet.network === 'futurenet'
        ? Networks.FUTURENET
        : Networks.PUBLIC;

    // 3. Build Stellar asset object
    let stellarAsset: StellarAsset;
    if (sym === 'XLM') {
      stellarAsset = StellarAsset.native();
    } else {
      const matchedAsset = assets.find((a) => a.symbol === sym);
      if (!matchedAsset || !matchedAsset.issuer) {
        throw new Error(`Asset issuer details not found for ${sym}`);
      }
      stellarAsset = new StellarAsset(sym, matchedAsset.issuer);
    }

    // 4. Build transaction
    const sourceAccount = new Account(wallet.address, sequence);
    const txBuilder = new TransactionBuilder(sourceAccount, {
      fee: '1000', // 1000 stroops (0.0001 XLM)
      networkPassphrase,
    }).addOperation(
      Operation.payment({
        destination: recipient,
        asset: stellarAsset,
        amount: debitAmount.toFixed(7), // Stellar has up to 7 decimal precision
      })
    );

    if (memo) {
      txBuilder.addMemo(Memo.text(memo));
    }

    const tx = txBuilder.setTimeout(30).build();
    const transactionXdr = tx.toXDR();

    // 5. Sign transaction
    const signedXdr = await connectedWallet.signTransaction(transactionXdr, {
      networkPassphrase,
      address: wallet.address,
    });

    // 6. Submit transaction
    const submitResponse = await fetch(`${horizonUrl}/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ tx: signedXdr }),
    });

    const submitData = await submitResponse.json();
    if (!submitResponse.ok) {
      console.error('Submission error response:', submitData);
      const errorMsg = submitData.extras?.result_codes?.operations?.join(', ') || submitData.detail || 'Submission failed';
      throw new Error(`Transaction submission failed: ${errorMsg}`);
    }

    const txHash = submitData.hash;
    const ledger = submitData.ledger;

    // 7. Success state updates
    const nextBalances = {
      ...wallet.balances,
      [sym]: Math.max(0, wallet.balances[sym as keyof typeof wallet.balances] - debitAmount),
    };

    setWallet((prev) => ({
      ...prev,
      balances: nextBalances,
    }));

    // Inject outbound payment block transaction
    const newTx: Transaction = {
      id: txHash,
      type: 'send',
      asset: sym,
      amount: debitAmount,
      fromAddress: wallet.address,
      toAddress: recipient,
      timestamp: 'Just now',
      status: 'success',
      hash: txHash,
      fee: 0.0001,
      ledger: ledger,
      memo: memo || undefined,
    };

    setLocalTransactions((prev) => [newTx, ...prev]);
    setView('success-transaction');
  };

  // Build and Execute Real Swap Transaction via connected wallet
  const handleSwapSubmit = async (fromSymbol: string, toSymbol: string, amount: number, minReceived: number) => {
    if (!wallet.connected || !wallet.address) {
      throw new Error('Wallet not connected');
    }

    const connectedWallet = WalletManager.getConnectedWallet();
    if (!connectedWallet) {
      throw new Error('Connected wallet instance not found');
    }

    const horizonUrl = wallet.network === 'testnet'
      ? 'https://horizon-testnet.stellar.org'
      : wallet.network === 'futurenet'
        ? 'https://horizon-futurenet.stellar.org'
        : 'https://horizon.stellar.org';

    // 1. Load account sequence number
    const accountResponse = await fetch(`${horizonUrl}/accounts/${wallet.address}`);
    if (!accountResponse.ok) {
      if (accountResponse.status === 404) {
        throw new Error('Your Stellar account is not funded yet. Fund it with some XLM first.');
      }
      throw new Error(`Failed to load account sequence from Horizon: ${accountResponse.statusText}`);
    }
    const accountData = await accountResponse.json();
    const sequence = accountData.sequence;

    // 2. Determine network passphrase
    const networkPassphrase = wallet.network === 'testnet'
      ? Networks.TESTNET
      : wallet.network === 'futurenet'
        ? Networks.FUTURENET
        : Networks.PUBLIC;

    // 3. Build Stellar asset objects
    const resolveAsset = (sym: string) => {
      if (sym === 'XLM') return StellarAsset.native();
      const matchedAsset = assets.find((a) => a.symbol === sym);
      if (!matchedAsset || !matchedAsset.issuer) {
        throw new Error(`Asset issuer details not found for ${sym}`);
      }
      return new StellarAsset(sym, matchedAsset.issuer);
    };

    const sendStellarAsset = resolveAsset(fromSymbol);
    const destStellarAsset = resolveAsset(toSymbol);

    // 4. Build transaction with pathPaymentStrictSend
    const sourceAccount = new Account(wallet.address, sequence);
    const txBuilder = new TransactionBuilder(sourceAccount, {
      fee: '1000', // 1000 stroops (0.0001 XLM)
      networkPassphrase,
    }).addOperation(
      Operation.pathPaymentStrictSend({
        sendAsset: sendStellarAsset,
        sendAmount: amount.toFixed(7),
        destination: wallet.address,
        destAsset: destStellarAsset,
        destMin: minReceived.toFixed(7),
        path: [] // Let Horizon/Stellar routing find the direct market
      })
    );

    const tx = txBuilder.setTimeout(30).build();
    const transactionXdr = tx.toXDR();

    // 5. Sign transaction
    const signedXdr = await connectedWallet.signTransaction(transactionXdr, {
      networkPassphrase,
      address: wallet.address,
    });

    // 6. Submit transaction
    const submitResponse = await fetch(`${horizonUrl}/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ tx: signedXdr }),
    });

    const submitData = await submitResponse.json();
    if (!submitResponse.ok) {
      console.error('Swap submission error response:', submitData);
      const errorMsg = submitData.extras?.result_codes?.operations?.join(', ') || submitData.detail || 'Swap submission failed';
      throw new Error(`Swap failed: ${errorMsg}`);
    }

    // Call success handler upon success to update states
    handleSwapSuccess(fromSymbol, toSymbol, amount, minReceived);
  };

  // Tab navigation triggers
  const navTabs = [
    { label: 'Dashboard', icon: LayoutDashboard, viewTarget: 'dashboard' },
    { label: 'Assets', icon: Coins, viewTarget: 'assets' },
    { label: 'Swap', icon: ArrowLeftRight, viewTarget: 'swap' },
    { label: 'Activity', icon: History, viewTarget: 'history' },
  ] as const;

  const currentActiveTab = navTabs.find((t) => t.viewTarget === view)?.viewTarget;

  return (
    <div className="min-h-screen bg-[#0d0f14] text-white flex flex-col font-sans relative antialiased selection:bg-sky-500/25 selection:text-sky-300">
      {/* Upper Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#0d0f14]/85 backdrop-blur-xl border-b border-white/5 py-4 px-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        {/* Title Identity */}
        <div
          onClick={() => setView('landing')}
          className="flex items-center gap-3 cursor-pointer group"
          id="stellarflow-logo-branding"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center text-white border-2 border-white/10 group-hover:scale-105 transition-transform subtle-glow">
            <Star className="w-4.5 h-4.5 fill-white/10" />
          </div>
          <span className="font-extrabold text-[#ffffff] tracking-tight font-sans text-xl">
            StellarFlow
          </span>
        </div>

        {/* Desktop View Navigation Headers */}
        {wallet.connected && (
          <nav className="hidden lg:flex items-center gap-1 bg-[#161B25]/30 p-1 rounded-xl border border-white/5">
            {navTabs.map((tab) => {
              const IconComp = tab.icon;
              const isActive = currentActiveTab === tab.viewTarget;
              return (
                <button
                  key={tab.label}
                  onClick={() => {
                    setView(tab.viewTarget);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-2 font-bold text-xs rounded-lg flex items-center gap-2 cursor-pointer select-none transition-all ${isActive
                    ? 'bg-white text-black font-extrabold shadow'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <IconComp className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-4">
          {/* Connection status card / Connect trigger */}
          {!wallet.connected ? (
            <button
              onClick={() => setView('connect-wallet')}
              className="px-5 py-2.5 bg-sky-400 hover:bg-sky-300 text-black font-extrabold text-xs rounded-xl shadow shadow-sky-400/5 hover:scale-[1.02] active:scale-95 transition-all outline-none font-semibold cursor-pointer"
            >
              Connect Wallet
            </button>
          ) : (
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-bold text-gray-300">
                  {wallet.address.slice(0, 4)}...{wallet.address.slice(-4)}
                </span>
              </div>
              <button
                onClick={handleDisconnectWallet}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors cursor-pointer border border-red-500/20"
                title="Disconnect Wallet"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Mobile responsive toggle header menu button */}
          {wallet.connected && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile Responsive Navigation overlay menu */}
      <AnimatePresence>
        {mobileMenuOpen && wallet.connected && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-[72px] left-0 w-full bg-[#0d0f14]/95 border-b border-white/5 z-30 backdrop-blur-xl p-6"
          >
            <nav className="flex flex-col gap-2">
              {navTabs.map((tab) => {
                const IconComp = tab.icon;
                const isActive = currentActiveTab === tab.viewTarget;
                return (
                  <button
                    key={tab.label}
                    onClick={() => {
                      setView(tab.viewTarget);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full p-3 font-bold text-sm rounded-xl flex items-center gap-3 cursor-pointer select-none transition-all ${isActive
                      ? 'bg-white text-black font-extrabold'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <IconComp className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Core Router View Layout */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-6 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full"
          >
            {view === 'landing' && <LandingPage onNavigate={setView} />}

            {view === 'connect-wallet' && <ConnectWalletPage onConnect={handleConnectWallet} />}

            {view === 'success-wallet' && (
              <SuccessWalletPage wallet={wallet} onContinue={() => setView('dashboard')} />
            )}

            {view === 'dashboard' && (
              <DashboardPage
                wallet={wallet}
                assets={assets}
                transactions={transactions}
                loadingTransactions={loadingTransactions}
                onNavigate={setView}
                onSelectTransaction={(tx) => setSelectedTransaction(tx)}
              />
            )}

            {view === 'assets' && <AssetsPage assets={assets} onNavigate={setView} />}

            {view === 'swap' && (
              <SwapPage
                assets={assets}
                onSwapSuccess={handleSwapSuccess}
                onSwapSubmit={handleSwapSubmit}
                onNavigate={setView}
              />
            )}

            {view === 'history' && (
              <HistoryPage
                transactions={transactions}
                onSelectTransaction={(tx) => setSelectedTransaction(tx)}
                onNavigate={setView}
              />
            )}

            {view === 'send-xlm' && (
              <SendXlmPage assets={assets} onReview={handlePrepareSend} onNavigate={setView} />
            )}

            {view === 'review-transaction' && (
              <ReviewTransactionPage
                recipient={sendSummary.recipient}
                amount={sendSummary.amount}
                memo={sendSummary.memo}
                assetSymbol={sendSummary.assetSymbol}
                onConfirm={handleConfirmSend}
                onNavigate={setView}
              />
            )}

            {view === 'success-transaction' && (
              <SuccessTransactionPage
                recipient={sendSummary.recipient}
                amount={sendSummary.amount}
                assetSymbol={sendSummary.assetSymbol}
                onNavigate={setView}
              />
            )}

            {view === 'transaction-details' && (
              <TransactionDetailsPage transaction={selectedTransaction} onNavigate={setView} />
            )}

            {view === 'activity-analytics' && (
              <ActivityAnalytics onNavigate={setView} />
            )}

            {view === 'sync' && <SyncPage onNavigate={setView} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/5 py-6 text-center select-none max-w-7xl mx-auto w-full">
        <p className="text-gray-500 text-xs">
          © 2026 StellarFlow Labs. Sovereign key signatures. Self-custodial.
        </p>
      </footer>
    </div>
  );
}
