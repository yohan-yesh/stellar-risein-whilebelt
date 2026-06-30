import { useState, FormEvent } from 'react';
import { ArrowLeft, Wallet, AlertCircle, HelpCircle } from 'lucide-react';
import { Asset, ViewState } from '../types';

interface SendXlmPageProps {
  assets: Asset[];
  onReview: (recipient: string, amount: number, memo?: string, assetSymbol?: string) => void;
  onNavigate: (view: ViewState) => void;
}

export default function SendXlmPage({ assets, onReview, onNavigate }: SendXlmPageProps) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [selectedAsset, setSelectedAsset] = useState('XLM');
  const [errorMsg, setErrorMsg] = useState('');

  const activeAsset = assets.find((a) => a.symbol === selectedAsset);

  const handleMax = () => {
    if (activeAsset) {
      // Deduct fee slightly for XLM
      const maxAmt = selectedAsset === 'XLM' ? Math.max(0, activeAsset.balance - 0.0001) : activeAsset.balance;
      setAmount(maxAmt.toString());
    }
  };

  const handleValidate = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const parsedAmount = parseFloat(amount);
    if (!recipient.trim()) {
      setErrorMsg('Recipient address is required.');
      return;
    }
    if (recipient.trim().length < 20 || !recipient.startsWith('G')) {
      setErrorMsg('Invalid Stellar public address (must start with G).');
      return;
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrorMsg('Please enter a constructive positive amount.');
      return;
    }
    if (activeAsset && parsedAmount > activeAsset.balance) {
      setErrorMsg(`Insufficient ${selectedAsset} balance.`);
      return;
    }

    onReview(recipient.trim(), parsedAmount, memo.trim(), selectedAsset);
  };

  return (
    <div className="max-w-lg mx-auto py-4">
      {/* Back to dashboard button */}
      <button
        onClick={() => onNavigate('dashboard')}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Workspace</span>
      </button>

      <div className="bg-[#161B25]/80 border border-white/5 rounded-[32px] p-6 space-y-6 shadow-2xl relative text-left">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-sky-400/20 to-transparent" />
        <div>
          <h2 className="text-2xl font-bold text-white font-sans">Send Asset</h2>
          <p className="text-gray-400 text-xs mt-1">Dispatch digital values across the global network in seconds.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl flex gap-3 text-xs items-center">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="font-semibold">{errorMsg}</p>
          </div>
        )}

        <form onSubmit={handleValidate} className="space-y-5">
          {/* Asset Picker Select */}
          <div className="space-y-2">
            <label className="text-gray-400 text-xs font-semibold font-mono uppercase">Select Value Token</label>
            <select
              value={selectedAsset}
              onChange={(e) => {
                setSelectedAsset(e.target.value);
                setAmount('');
                setErrorMsg('');
              }}
              className="w-full bg-[#11131a] hover:bg-[#11131a]/80 border border-white/5 hover:border-white/10 rounded-xl p-3.5 text-white outline-none text-sm transition-all font-semibold font-sans"
            >
              {assets.map((a) => (
                <option key={a.symbol} value={a.symbol}>
                  {a.symbol} - {a.name} ({a.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })} available)
                </option>
              ))}
            </select>
          </div>

          {/* Recipient Input */}
          <div className="space-y-2">
            <label className="text-gray-400 text-xs font-semibold font-mono uppercase">Recipient Address (G...)</label>
            <input
              type="text"
              placeholder="e.g. GB7D...4K9L or federation*stellar.org"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full bg-[#11131a] border border-white/5 focus:border-sky-500/30 rounded-xl p-3.5 text-white font-mono text-xs md:text-sm outline-none transition-all placeholder:text-gray-600"
            />
          </div>

          {/* Amount input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-gray-400 text-xs font-semibold font-mono uppercase">Send Amount</label>
              <button
                type="button"
                onClick={handleMax}
                className="text-xs text-sky-400 hover:text-sky-300 font-semibold"
              >
                Use Max Balance
              </button>
            </div>
            <div className="relative">
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-[#11131a] border border-white/5 focus:border-sky-500/30 rounded-xl p-3.5 pl-4 pr-16 text-white font-mono text-sm outline-none transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-gray-400">
                {selectedAsset}
              </span>
            </div>
          </div>

          {/* Optional Memo field */}
          <div className="space-y-2">
            <label className="text-gray-400 text-xs font-semibold font-mono uppercase">Memo (Optional)</label>
            <input
              type="text"
              placeholder="Stellar base-64 or text notes memo"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              className="w-full bg-[#11131a] border border-white/5 focus:border-sky-500/30 rounded-xl p-3.5 text-white text-sm outline-none transition-all placeholder:text-gray-600 font-sans"
            />
            <p className="text-gray-500 text-[10px] leading-relaxed">
              Required by exchanges/deposit services. Ensure it is correct to preserve transaction integrity.
            </p>
          </div>

          {/* Network Fee Overview */}
          <div className="bg-white/5 p-4 rounded-xl text-xs space-y-2 text-[#94a3b8] font-mono leading-normal">
            <div className="flex justify-between">
              <span>Estimated Network Fee</span>
              <span className="text-[#a78bfa]">0.00001 XLM (Base)</span>
            </div>
            <div className="flex justify-between">
              <span>Settlement speed</span>
              <span className="text-emerald-400">⚡ 3-5 seconds</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-sky-400 hover:bg-sky-300 text-black font-extrabold rounded-xl text-center select-none cursor-pointer active:scale-95 transition-all outline-none text-sm shadow-xl shadow-sky-500/10 font-bold"
          >
            Review Transaction
          </button>
        </form>
      </div>
    </div>
  );
}
