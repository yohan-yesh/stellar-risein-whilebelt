import { useState } from 'react';
import { RefreshCw, ArrowDown, HelpCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { Asset, ViewState } from '../types';

interface SwapPageProps {
  assets: Asset[];
  onSwapSuccess: (fromSymbol: string, toSymbol: string, amount: number, receivedAmount: number) => void;
  onSwapSubmit: (fromSymbol: string, toSymbol: string, amount: number, minReceived: number) => Promise<void>;
  onNavigate: (view: ViewState) => void;
}

export default function SwapPage({ assets, onSwapSuccess, onSwapSubmit, onNavigate }: SwapPageProps) {
  const [fromAsset, setFromAsset] = useState('XLM');
  const [toAsset, setToAsset] = useState('USDC');
  const [fromAmount, setFromAmount] = useState('');
  const [isSwapping, setIsSwapping] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [swappedDetails, setSwappedDetails] = useState({ from: '', to: '', amount: 0, received: 0 });

  const fromAssetData = assets.find((a) => a.symbol === fromAsset);
  const toAssetData = assets.find((a) => a.symbol === toAsset);

  // Conversion rate logic
  // XLM -> USDC = fromAmount * 0.142
  // USDC -> XLM = fromAmount / 0.142
  const getConversionRate = () => {
    if (fromAsset === toAsset) return 1;
    if (fromAsset === 'XLM' && toAsset === 'USDC') return 0.1425;
    if (fromAsset === 'USDC' && toAsset === 'XLM') return 1 / 0.1425;
    if (fromAsset === 'XLM' && toAsset === 'yXLM') return 1.0;
    if (fromAsset === 'yXLM' && toAsset === 'XLM') return 1.0;
    if (fromAsset === 'XLM' && toAsset === 'AQUA') return 95.0;
    if (fromAsset === 'AQUA' && toAsset === 'XLM') return 1 / 95.0;
    return 1;
  };

  const conversionRate = getConversionRate();
  const calculatedReceived = fromAmount ? parseFloat(fromAmount) * conversionRate : 0;

  const handleSwap = async () => {
    setErrorMsg('');
    const val = parseFloat(fromAmount);
    if (!val || val <= 0) return;
    if (fromAssetData && val > fromAssetData.balance) {
      setErrorMsg('Insufficient balance');
      return;
    }

    setIsSwapping(true);
    try {
      // Allow 1% slippage for minReceived
      const minReceived = calculatedReceived * 0.99;
      await onSwapSubmit(fromAsset, toAsset, val, minReceived);
      
      setSuccess(true);
      setSwappedDetails({
        from: fromAsset,
        to: toAsset,
        amount: val,
        received: calculatedReceived
      });
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to submit swap transaction.');
    } finally {
      setIsSwapping(false);
    }
  };

  const handleFlip = () => {
    const currentFrom = fromAsset;
    setFromAsset(toAsset);
    setToAsset(currentFrom);
    setFromAmount('');
  };

  return (
    <div className="max-w-md mx-auto py-6">
      {!success ? (
        <div className="bg-[#161B25]/80 border border-white/5 rounded-[32px] p-6 space-y-6 shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-sky-400/20 to-transparent" />
          <h2 className="text-2xl font-bold text-white text-left font-sans">Swap Assets</h2>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl flex gap-3 text-xs items-center text-left">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="font-semibold">{errorMsg}</p>
            </div>
          )}

          <div className="space-y-4">
            {/* From Input Area */}
            <div className="bg-[#11131a] p-4 rounded-2xl border border-white/5 text-left space-y-2 relative">
              <div className="flex justify-between items-center text-[#94a3b8] text-xs font-semibold">
                <span>PAY</span>
                <span className="font-mono">
                  Balance: {fromAssetData?.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })} {fromAsset}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4">
                <input
                  type="number"
                  placeholder="0.00"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  disabled={isSwapping}
                  className="bg-transparent text-2xl font-mono text-white placeholder:text-gray-600 outline-none w-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <select
                  value={fromAsset}
                  onChange={(e) => setFromAsset(e.target.value)}
                  disabled={isSwapping}
                  className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold p-3 rounded-xl outline-none"
                >
                  {assets.map((a) => (
                    <option key={a.symbol} value={a.symbol} className="bg-[#11131a] text-white">
                      {a.symbol}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Flip Button */}
            <div className="relative flex justify-center -my-2.5 z-10">
              <button
                onClick={handleFlip}
                disabled={isSwapping}
                className="w-10 h-10 bg-sky-400 hover:bg-sky-300 text-black rounded-xl flex items-center justify-center transition-all shadow-lg active:rotate-180 duration-300 pointer-events-auto"
              >
                <ArrowDown className="w-5 h-5 font-bold" />
              </button>
            </div>

            {/* To Input Area */}
            <div className="bg-[#11131a] p-4 rounded-2xl border border-white/5 text-left space-y-2">
              <div className="flex justify-between items-center text-[#94a3b8] text-xs font-semibold">
                <span>RECEIVE (ESTIMATED)</span>
                <span className="font-mono">
                  Balance: {toAssetData?.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })} {toAsset}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4">
                <p className="font-mono text-2xl text-white">
                  {calculatedReceived > 0 ? calculatedReceived.toLocaleString(undefined, { minimumFractionDigits: 4 }) : '0.00'}
                </p>
                <select
                  value={toAsset}
                  onChange={(e) => setToAsset(e.target.value)}
                  disabled={isSwapping}
                  className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold p-3 rounded-xl outline-none"
                >
                  {assets.map((a) => (
                    <option key={a.symbol} value={a.symbol} className="bg-[#11131a] text-white">
                      {a.symbol}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing Info */}
          {fromAmount && fromAsset !== toAsset && (
            <div className="bg-white/5 p-4 rounded-xl text-left space-y-1.5 text-xs text-gray-400">
              <div className="flex justify-between">
                <span>Rate</span>
                <span className="font-mono text-white">
                  1 {fromAsset} = {conversionRate.toFixed(4)} {toAsset}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Network Fee</span>
                <span className="font-mono text-[#a78bfa]">0.00001 XLM</span>
              </div>
              <div className="flex justify-between">
                <span>Paths</span>
                <span className="font-sans text-sky-400 font-semibold">Pathfinding enabled (Direct)</span>
              </div>
            </div>
          )}

          <button
            onClick={handleSwap}
            disabled={!fromAmount || parseFloat(fromAmount) <= 0 || fromAsset === toAsset || isSwapping}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all outline-none font-sans select-none ${
              !fromAmount || parseFloat(fromAmount) <= 0 || fromAsset === toAsset
                ? 'bg-white/5 border border-white/5 text-gray-500 cursor-not-allowed'
                : 'bg-sky-400 text-black hover:bg-sky-300 shadow-lg shadow-sky-400/10 cursor-pointer active:scale-95'
            }`}
          >
            {isSwapping ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Simulating Trustlines & Swap...</span>
              </>
            ) : (
              <span>Swap Asset</span>
            )}
          </button>
        </div>
      ) : (
        /* Success celebration block */
        <div className="bg-[#161B25]/80 border border-white/5 rounded-[32px] p-8 text-center space-y-6 shadow-2xl relative">
          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-white font-sans">Swap Successful</h2>
            <p className="text-gray-400 text-sm max-w-xs mx-auto">
              Your assets have been converted. The trustlines updated instantly.
            </p>
          </div>

          <div className="bg-white/5 p-5 rounded-2xl text-left font-mono text-xs space-y-3">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-gray-500 uppercase">Swapped</span>
              <span className="text-white font-bold">
                {swappedDetails.amount} {swappedDetails.from}
              </span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-gray-500 uppercase">Received</span>
              <span className="text-emerald-400 font-bold">
                {swappedDetails.received.toLocaleString(undefined, { minimumFractionDigits: 4 })} {swappedDetails.to}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 uppercase">Routing fee</span>
              <span className="text-[#a78bfa]">0.00001 XLM</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => {
                setSuccess(false);
                setFromAmount('');
              }}
              className="w-1/2 py-3 border border-white/10 hover:border-white/20 hover:bg-white/5 text-white font-bold text-xs rounded-xl"
            >
              Swap Again
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-1/2 py-3 bg-sky-400 hover:bg-sky-300 text-black font-bold text-xs rounded-xl"
            >
              Returnto Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
