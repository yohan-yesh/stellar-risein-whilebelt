import { useState } from 'react';
import { CheckCircle2, ChevronRight, Copy, ExternalLink } from 'lucide-react';
import { ViewState } from '../types';

interface SuccessTransactionPageProps {
  recipient: string;
  amount: number;
  assetSymbol?: string;
  onNavigate: (view: ViewState) => void;
}

export default function SuccessTransactionPage({
  recipient,
  amount,
  assetSymbol = 'XLM',
  onNavigate,
}: SuccessTransactionPageProps) {
  const [copied, setCopied] = useState(false);
  const txHash = '4b9f23fa9081bc89a71b2d039281bc8e09f8c7b6d5e4a3b2c1f0d9e8d7c6b5a4';

  const handleCopy = () => {
    navigator.clipboard.writeText(txHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-md mx-auto py-6">
      <div className="bg-[#161B25]/80 border border-white/5 rounded-[32px] p-8 text-center space-y-6 shadow-2xl relative text-left">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-emerald-500/20 to-transparent" />

        {/* Big Celebration Checked Circle Icon */}
        <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2 shadow-xl shadow-emerald-500/5">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2 text-center text-left">
          <h2 className="text-2xl font-extrabold text-white font-sans">Transaction Dispatched</h2>
          <p className="text-gray-400 text-sm max-w-xs mx-auto">
            Your transaction has been written and finalized on the immutable Stellar blockchain ledger.
          </p>
        </div>

        {/* Transaction Summary Block */}
        <div className="bg-[#11131a] border border-white/5 p-5 rounded-2xl space-y-3 font-mono text-xs">
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-gray-500">AMOUNT DEBITED</span>
            <span className="text-white font-bold text-sm">
              {amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {assetSymbol}
            </span>
          </div>

          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-gray-500">RECIPIENT</span>
            <span className="text-white font-bold max-w-[150px] truncate block">
              {recipient}
            </span>
          </div>

          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-gray-500">STATUS</span>
            <span className="text-emerald-400 font-bold uppercase tracking-wider">Finalized</span>
          </div>

          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-gray-500">LEDGER SEQUENCE</span>
            <span className="text-white">#48,291,044</span>
          </div>

          <div className="flex justify-between items-start pt-1">
            <span className="text-gray-500">TRANSACTION HASH</span>
            <button
              onClick={handleCopy}
              className="text-[#94a3b8] hover:text-white flex items-center gap-1.5 transition-colors text-right relative font-semibold"
            >
              <span className="block max-w-[120px] truncate text-right text-[11px] font-mono">
                {txHash}
              </span>
              <Copy className="w-3.5 h-3.5 flex-shrink-0" />
              {copied && (
                <span className="absolute -top-6 right-0 bg-black text-white text-[9px] px-2 py-0.5 rounded shadow">
                  Copied!
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Outer Links buttons */}
        <div className="space-y-3 pt-2">
          <a
            href={`https://stellar.expert/explorer/public/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3.5 border border-white/10 hover:border-white/20 hover:bg-white/5 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 select-none"
          >
            <span>View on Stellar.expert</span>
            <ExternalLink className="w-4 h-4 text-sky-400" />
          </a>

          <button
            onClick={() => onNavigate('dashboard')}
            className="w-full py-3.5 bg-sky-400 hover:bg-sky-300 text-black font-extrabold text-xs rounded-xl flex items-center justify-center gap-1 cursor-pointer select-none"
          >
            <span>Return to Workspace Dashboard</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
