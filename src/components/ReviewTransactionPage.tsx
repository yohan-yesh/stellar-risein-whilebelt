import { useState } from 'react';
import { ArrowLeft, ShieldAlert, Sparkles, AlertTriangle, AlertCircle } from 'lucide-react';
import { ViewState } from '../types';

interface ReviewTransactionPageProps {
  recipient: string;
  amount: number;
  memo?: string;
  assetSymbol?: string;
  onConfirm: () => Promise<void>;
  onNavigate: (view: ViewState) => void;
}

export default function ReviewTransactionPage({
  recipient,
  amount,
  memo,
  assetSymbol = 'XLM',
  onConfirm,
  onNavigate,
}: ReviewTransactionPageProps) {
  const [isSigning, setIsSigning] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleConfirmAndSign = async () => {
    setIsSigning(true);
    setErrorMsg('');
    try {
      await onConfirm();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to sign and submit transaction.');
      setIsSigning(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-4">
      {/* Back button */}
      <button
        onClick={() => onNavigate('send-xlm')}
        disabled={isSigning}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Modify details</span>
      </button>

      <div className="bg-[#161B25]/80 border border-white/5 rounded-[32px] p-6 space-y-6 shadow-2xl relative text-left">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-purple-500/20 to-transparent" />

        <div className="text-center space-y-2 py-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#a78bfa] font-mono">
            Transaction Summary
          </span>
          <p className="text-3xl font-extrabold text-white font-mono">
            -{amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {assetSymbol}
          </p>
          <p className="text-gray-500 text-xs text-center font-semibold">
            Preparing to sign on Albedo/Freighter ledger sequence
          </p>
        </div>

        {/* Transaction details card */}
        <div className="bg-[#11131a] border border-white/5 p-5 rounded-2xl space-y-3 font-mono text-xs">
          <div className="flex justify-between items-start border-b border-white/5 pb-3">
            <span className="text-gray-500 uppercase font-bold">RECIPIENT</span>
            <div className="text-right">
              <span className="text-white font-mono block select-all font-semibold break-all max-w-[200px]">
                {recipient}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase mt-1">
                Verified Address
              </span>
            </div>
          </div>

          {memo && (
            <div className="flex justify-between border-b border-white/5 pb-3">
              <span className="text-gray-500 uppercase font-bold">MEMO</span>
              <span className="text-white font-semibold">{memo}</span>
            </div>
          )}

          <div className="flex justify-between border-b border-white/5 pb-3">
            <span className="text-gray-500 uppercase font-bold">BASE NETWORK FEE</span>
            <span className="text-white font-semibold">0.00001 {assetSymbol === 'XLM' ? 'XLM' : 'XLM equivalent'}</span>
          </div>

          <div className="flex justify-between pt-1 text-sm font-bold">
            <span className="text-gray-400">TOTAL TO DEBIT</span>
            <span className="text-sky-300">
              {(amount + (assetSymbol === 'XLM' ? 0.00001 : 0)).toLocaleString(undefined, { minimumFractionDigits: 5 })} {assetSymbol}
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl flex gap-3 text-xs items-center">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="font-semibold">{errorMsg}</p>
          </div>
        )}

        {/* Irreversible Transaction warning */}
        <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-4 rounded-xl flex gap-3 text-xs leading-relaxed">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <div>
            <p className="font-bold">Irreversible Action</p>
            <p className="text-gray-500 font-medium mt-1">
              Stellar transactions are immediate and absolute. We recommend reviewing the target balance of the recipient carefully before signing.
            </p>
          </div>
        </div>

        <button
          onClick={handleConfirmAndSign}
          disabled={isSigning}
          className="w-full py-4 bg-white hover:bg-neutral-100 text-black font-extrabold rounded-xl transition-all shadow-lg text-center flex items-center justify-center gap-2 select-none"
        >
          {isSigning ? (
            <>
              <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <span>Awaiting Wallet Signature...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-sky-500 fill-sky-500/10" />
              <span>Confirm & Sign Transaction</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
