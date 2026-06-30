import { ArrowLeft, Clock, ShieldCheck, Cpu, Code } from 'lucide-react';
import { Transaction, ViewState } from '../types';
import { formatAddress, formatHash } from '../data';

interface TransactionDetailsPageProps {
  transaction: Transaction | null;
  onNavigate: (view: ViewState) => void;
}

export default function TransactionDetailsPage({ transaction, onNavigate }: TransactionDetailsPageProps) {
  if (!transaction) {
    return (
      <div className="py-12 text-center text-gray-500 text-sm">
        No active transaction selected.
        <button onClick={() => onNavigate('history')} className="text-sky-400 hover:underline block mx-auto mt-2">
          Back to Ledger Activity
        </button>
      </div>
    );
  }

  const isSwap = transaction.type === 'swap';
  const isSent = transaction.type === 'send';
  let typeText = 'Transfer Received';
  let amountSign = '+';
  let statusBadge = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';

  if (isSent) {
    typeText = 'Transfer Sent';
    amountSign = '-';
    statusBadge = 'bg-sky-500/10 text-sky-400 border border-sky-500/20';
  } else if (isSwap) {
    typeText = `Asset Swapped (${transaction.fromAsset} ➔ ${transaction.toAsset})`;
    amountSign = '';
    statusBadge = 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
  }

  if (transaction.status === 'failed') {
    statusBadge = 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
  } else if (transaction.status === 'pending') {
    statusBadge = 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse';
  }

  return (
    <div className="max-w-4xl mx-auto py-4 text-left">
      {/* Back CTA */}
      <button
        onClick={() => onNavigate('history')}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Ledger Activity</span>
      </button>

      {/* Main Grid: Info Cards + Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Bento: Detailed properties */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#161B25]/80 border border-white/5 rounded-3xl p-6 space-y-6 relative">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-white/10 to-transparent" />

            <div className="flex flex-wrap justify-between items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge}`}>
                {transaction.status.toUpperCase()}
              </span>
              <span className="font-mono text-xs text-gray-500 font-bold">Ledger #{transaction.ledger}</span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold font-mono tracking-widest text-[#94a3b8] block uppercase">
                {typeText}
              </span>
              <h3 className="text-3xl font-extrabold text-white font-mono">
                {amountSign}
                {transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}{' '}
                {isSwap ? transaction.toAsset : transaction.asset}
              </h3>
            </div>

            {/* Grid properties */}
            <div className="divide-y divide-white/5 font-mono text-xs pt-4">
              <div className="flex justify-between py-3.5">
                <span className="text-gray-500 uppercase font-bold">SENDER ADDRESS</span>
                <span className="text-white select-all font-semibold block max-w-[200px] truncate">
                  {transaction.fromAddress}
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-gray-500 uppercase font-bold">RECIPIENT ADDRESS</span>
                <span className="text-white select-all font-semibold block max-w-[200px] truncate">
                  {transaction.toAddress}
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-gray-500 uppercase font-bold">TRANSACTION HASH</span>
                <span className="text-sky-300 select-all font-semibold block max-w-[200px] truncate">
                  {transaction.hash}
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-gray-500 uppercase font-bold">BASE NETWORK FEE</span>
                <span className="text-white font-semibold">{transaction.fee.toFixed(5)} XLM</span>
              </div>
              {transaction.memo && (
                <div className="flex justify-between py-3.5">
                  <span className="text-gray-500 uppercase font-bold">MEMO VALUE</span>
                  <span className="text-white font-semibold">{transaction.memo}</span>
                </div>
              )}
            </div>
          </div>

          {/* Core metadata widgets */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#161B25]/40 border border-white/5 p-4 rounded-2xl flex gap-3 text-left">
              <Cpu className="w-5 h-5 text-sky-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Surge Pricing</p>
                <p className="font-semibold text-white text-xs mt-1">Surge Inactive</p>
              </div>
            </div>
            <div className="bg-[#161B25]/40 border border-white/5 p-4 rounded-2xl flex gap-3 text-left">
              <Code className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Sequence</p>
                <p className="font-semibold text-white text-xs mt-1">SEP-10 Active</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Bento: Status Timeline progression */}
        <div className="lg:col-span-5 bg-[#161B25]/60 border border-white/5 p-6 rounded-[28px] space-y-6">
          <h4 className="text-sm font-mono font-bold text-gray-400 uppercase tracking-wider">Status Timeline</h4>

          <div className="relative pl-6 border-l border-white/5 space-y-8 text-left">
            {/* Step 1 */}
            <div className="relative">
              <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/30">
                ✓
              </span>
              <div>
                <p className="font-bold text-white text-sm">Prepared Transaction</p>
                <p className="text-gray-500 text-xs mt-0.5">Parameters computed, path validated</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/30">
                ✓
              </span>
              <div>
                <p className="font-bold text-white text-sm">Signed Ledger</p>
                <p className="text-gray-500 text-xs mt-0.5">Signature validated on security hardware</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/30">
                ✓
              </span>
              <div>
                <p className="font-bold text-white text-sm">Submitted Sequence</p>
                <p className="text-gray-500 text-xs mt-0.5">Broadcasted to Stellar validator index nodes</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <span className={`absolute -left-9 top-1 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs border ${
                transaction.status === 'success'
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : transaction.status === 'failed'
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse'
              }`}>
                {transaction.status === 'success' ? '✓' : transaction.status === 'failed' ? '✕' : '•'}
              </span>
              <div>
                <p className="font-bold text-white text-sm">Finalized Ledger</p>
                <p className="text-gray-500 text-xs mt-0.5">
                  {transaction.status === 'success'
                    ? 'Written to immutable global state'
                    : transaction.status === 'failed'
                    ? 'Sequence rejected by validators'
                    : 'Awaiting network consensus...'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#11131a] p-4 rounded-xl flex gap-3 items-center text-xs text-[#94a3b8] leading-tight font-sans">
            <Clock className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <span>Consensus validated at {transaction.timestamp}.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
