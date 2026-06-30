import { BadgeCheck, Network, Copy, ArrowRight, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { formatAddress } from '../data';
import { WalletState } from '../types';

interface SuccessWalletPageProps {
  wallet: WalletState;
  onContinue: () => void;
}

export default function SuccessWalletPage({ wallet, onContinue }: SuccessWalletPageProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(wallet.address);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-12 text-center max-w-xl mx-auto space-y-8 relative">
      {/* Background glow sparks */}
      <div className="absolute w-[250px] h-[250px] bg-sky-500/10 blur-[80px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10" />

      {/* Orbit Success Loader Graphic */}
      <div className="relative flex items-center justify-center">
        {/* Orbit loop */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
          className="absolute w-32 h-32 rounded-full border-2 border-dashed border-sky-400/20"
        >
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-sky-400 rounded-full shadow-[0_0_10px_#38bdf8]" />
        </motion.div>

        {/* Core Success Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-24 h-24 bg-gradient-to-tr from-sky-400 to-indigo-600 rounded-full flex items-center justify-center text-white border-2 border-white/20 shadow-xl shadow-sky-500/20"
        >
          <BadgeCheck className="w-12 h-12" />
        </motion.div>
      </div>

      <div className="space-y-3">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans">
          Connection Successful
        </h2>
        <p className="text-gray-400 text-sm max-w-sm mx-auto">
          StellarFlow is securely paired with your <span className="text-sky-400 font-semibold">{wallet.provider}</span> keys.
        </p>
      </div>

      {/* Wallet detail badge */}
      <div className="bg-[#161B25]/80 border border-white/5 p-6 rounded-2xl w-full space-y-4 text-left shadow-lg scale-95 md:scale-100 transition-transform">
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <span className="text-gray-400 text-xs font-mono font-bold select-none uppercase tracking-wider">Account Address</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 transition-colors font-semibold"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Address</span>
          </button>
        </div>
        <p className="font-mono text-sm tracking-wide text-gray-200 select-all break-all bg-black/20 p-3 rounded-lg">
          {wallet.address}
        </p>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="bg-white/5 p-3 rounded-xl flex items-center gap-2.5">
            <UserCheck className="w-5 h-5 text-sky-400" />
            <div>
              <p className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">PROVIDER</p>
              <p className="text-xs font-bold text-white">{wallet.provider}</p>
            </div>
          </div>
          <div className="bg-white/5 p-3 rounded-xl flex items-center gap-2.5">
            <Network className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">NETWORK</p>
              <p className="text-xs font-bold text-white uppercase">{wallet.network}</p>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onContinue}
        className="px-10 py-4 bg-white hover:bg-neutral-100 text-black font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 font-semibold shadow-lg shadow-white/5 hover:scale-[1.02] active:scale-95"
      >
        <span>Continue to Dashboard</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
