import { ArrowUpRight, ArrowDownLeft, RefreshCw, Eye, Calendar, TrendingUp, ChevronRight, Activity, Wallet, Info, Loader2, Inbox } from 'lucide-react';
import { Asset, Transaction, ViewState, WalletState } from '../types';
import { formatAddress } from '../data';

interface DashboardPageProps {
  wallet: WalletState;
  assets: Asset[];
  transactions: Transaction[];
  loadingTransactions?: boolean;
  onNavigate: (view: ViewState) => void;
  onSelectTransaction: (tx: Transaction) => void;
}

export default function DashboardPage({
  wallet,
  assets,
  transactions,
  loadingTransactions = false,
  onNavigate,
  onSelectTransaction,
}: DashboardPageProps) {
  // Calculate total portfolio value in USD
  const totalValueUsd = assets.reduce((sum, asset) => {
    const balance = Number(asset.balance) || 0;
    const rate = Number(asset.usdValue) || 0;
    return sum + (balance * rate);
  }, 0);

  // Extract XLM dynamic price
  const xlmAsset = assets.find(a => a.symbol === 'XLM');
  const xlmPriceUsd = Number(xlmAsset?.usdValue) || 0;
  const formattedXlmPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
    maximumFractionDigits: 4
  }).format(xlmPriceUsd);

  // Format currency
  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(totalValueUsd);

  return (
    <div className="space-y-8 py-4">
      {/* Top Banner Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="text-left">
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">
            Account Workspace
          </h2>
          <p className="text-gray-400 text-sm">
            Quick oversight of your Stellar assets, ledger updates, and metrics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('sync')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium text-xs rounded-xl transition-all cursor-pointer select-none active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Balances</span>
          </button>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Mainnet Operational</span>
          </span>
        </div>
      </div>

      {/* Main Bento Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 Columns: Wallet Card & Actions */}
        <div className="lg:col-span-7 space-y-6">
          {/* Cosmic Portfolio Balance Card */}
          <div className="relative overflow-hidden bg-gradient-to-tr from-sky-500 via-[#101c40] to-indigo-950 p-8 rounded-[32px] border border-white/10 shadow-2xl space-y-8">
            {/* Ambient pattern overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50" />

            <div className="relative flex justify-between items-start flex-wrap gap-4">
              <div className="text-left space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#94a3b8] font-mono">
                  TOTAL PORTFOLIO VALUE
                </span>
                <p className="text-4xl md:text-5xl font-extrabold text-white font-sans tracking-tight">
                  {formattedTotal}
                </p>
              </div>
              <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-1.5 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                <span className="text-xs text-white font-semibold font-mono">
                  {wallet.network.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="relative flex justify-between items-end flex-wrap gap-4 border-t border-white/10 pt-6">
              <div className="text-left space-y-1.5">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider font-mono">
                  Stellar Address
                </p>
                <p className="font-mono text-sm tracking-wide text-gray-200 bg-black/30 px-3.5 py-1 rounded-lg">
                  {formatAddress(wallet.address)}
                </p>
              </div>
              <div className="text-right flex items-center gap-4">
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 font-semibold tracking-wider font-mono">PROVIDER</p>
                  <p className="font-semibold text-white text-xs">{wallet.provider || 'Not Connected'}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10 text-white">
                  <Wallet className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Boxes Grid */}
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => onNavigate('send-xlm')}
              className="group bg-[#161B25]/80 hover:bg-[#161B25] border border-white/5 hover:border-sky-500/30 p-5 rounded-3xl text-center space-y-3 transition-all cursor-pointer font-sans select-none"
            >
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center mx-auto transition-transform group-hover:scale-105">
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <span className="block text-sm font-bold text-white">Send</span>
            </button>

            <button
              onClick={() => onNavigate('swap')}
              className="group bg-[#161B25]/80 hover:bg-[#161B25] border border-white/5 hover:border-purple-500/30 p-5 rounded-3xl text-center space-y-3 transition-all cursor-pointer font-sans select-none"
            >
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mx-auto transition-transform group-hover:scale-105">
                <RefreshCw className="w-6 h-6" />
              </div>
              <span className="block text-sm font-bold text-white">Swap Assets</span>
            </button>

            <button
              onClick={() => onNavigate('activity-analytics')}
              className="group bg-[#161B25]/80 hover:bg-[#161B25] border border-white/5 hover:border-indigo-500/30 p-5 rounded-3xl text-center space-y-3 transition-all cursor-pointer font-sans select-none"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#3f51b5]/10 text-[#7986cb] flex items-center justify-center mx-auto transition-transform group-hover:scale-105">
                <Activity className="w-6 h-6" />
              </div>
              <span className="block text-sm font-bold text-white">Analytics</span>
            </button>
          </div>

          {/* Markets Quick Overviews */}
          <div className="bg-[#161B25]/40 border border-white/5 rounded-3xl p-6 space-y-4">
            <h4 className="text-sm font-mono text-gray-400 font-bold uppercase tracking-wider text-left">Market Overview</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#161B25]/80 border border-white/5 p-4 rounded-2xl text-left flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-500 font-semibold font-mono uppercase">XLM PRICE</p>
                  <p className="font-mono text-white text-lg font-bold pt-1">{formattedXlmPrice}</p>
                </div>
              </div>
              <div className="bg-[#161B25]/80 border border-white/5 p-4 rounded-2xl text-left flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-500 font-semibold font-mono uppercase">USDC STABILITY</p>
                  <p className="font-mono text-white text-lg font-bold pt-1">$1.0000</p>
                </div>
                <span className="text-xs text-gray-400 bg-white/5 px-2 py-0.5 rounded-full font-semibold font-mono">
                  PEG
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Recent Activity List */}
        <div className="lg:col-span-5 bg-[#161B25]/60 border border-white/5 rounded-[32px] p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
              <button
                onClick={() => onNavigate('history')}
                className="text-xs text-sky-400 hover:text-sky-300 transition-colors font-semibold flex items-center gap-1 select-none"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-white/5 text-left">
              {loadingTransactions ? (
                // Skeleton loading placeholders
                <div className="space-y-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex justify-between items-center py-3.5 px-2 animate-pulse">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/5" />
                        <div className="space-y-2">
                          <div className="h-3 w-28 bg-white/5 rounded-md" />
                          <div className="h-2 w-16 bg-white/5 rounded-md" />
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div className="h-3 w-20 bg-white/5 rounded-md ml-auto" />
                        <div className="h-2 w-14 bg-white/5 rounded-md ml-auto" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : transactions.length === 0 ? (
                // Empty state
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                    <Inbox className="w-7 h-7 text-gray-600" />
                  </div>
                  <p className="text-gray-500 text-sm font-semibold">No transactions yet</p>
                  <p className="text-gray-600 text-xs max-w-[200px] text-center leading-relaxed">
                    Your recent blockchain activity will appear here once available.
                  </p>
                </div>
              ) : (
              transactions.slice(0, 4).map((tx) => {
                const isSent = tx.type === 'send';
                const isSwap = tx.type === 'swap';
                let typeText = 'Received';
                let iconColor = 'text-emerald-400 bg-emerald-500/10';
                let amountSign = '+';
                let Icon = ArrowDownLeft;

                if (isSent) {
                  typeText = 'Sent';
                  iconColor = 'text-sky-400 bg-sky-500/10';
                  amountSign = '-';
                  Icon = ArrowUpRight;
                } else if (isSwap) {
                  typeText = 'Swapped';
                  iconColor = 'text-purple-400 bg-purple-500/10';
                  amountSign = '';
                  Icon = RefreshCw;
                }

                return (
                  <div
                    key={tx.id}
                    onClick={() => {
                      onSelectTransaction(tx);
                      onNavigate('transaction-details');
                    }}
                    className="flex justify-between items-center py-3.5 hover:bg-white/5 rounded-xl px-2 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${iconColor} flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-white text-xs md:text-sm">
                          {isSwap ? `${tx.fromAsset} → ${tx.toAsset}` : `${typeText} ${tx.asset}`}
                        </p>
                        <p className="text-gray-500 text-[10px] md:text-xs">
                          {tx.timestamp}
                        </p>
                      </div>
                    </div>

                    <div className="text-right space-y-1">
                      <p className={`font-mono text-xs md:text-sm font-bold ${isSwap ? 'text-purple-300' : isSent ? 'text-sky-300' : 'text-emerald-300'}`}>
                        {amountSign}
                        {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {isSwap ? tx.toAsset : tx.asset}
                      </p>
                      <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wide ${
                        tx.status === 'success' ? 'text-emerald-400' : tx.status === 'failed' ? 'text-rose-400' : 'text-amber-400'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          tx.status === 'success' ? 'bg-emerald-400' : tx.status === 'failed' ? 'bg-rose-400' : 'bg-amber-400 animate-pulse'
                        }`} />
                        {tx.status}
                      </span>
                    </div>
                  </div>
                );
              })
              )}
            </div>
          </div>

          {/* Quick Informational Box */}
          <div className="bg-[#11131a] border border-white/5 rounded-2xl p-4 flex gap-3 text-left">
            <Info className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-white">Institutional Shield</p>
              <p className="text-[11px] text-gray-500 leading-normal">
                Multi-signature security processes and ledger validations protect active balances.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
