import { motion } from 'motion/react';
import { Zap, CreditCard, ShieldCheck, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { ViewState } from '../types';

interface LandingPageProps {
  onNavigate: (view: ViewState) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="relative min-h-screen py-10 overflow-hidden flex flex-col justify-between">
      {/* Glow Backdrops */}
      <div className="absolute top-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-sky-500/10 blur-[100px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-purple-500/10 blur-[100px] rounded-full -z-10 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto pt-10 pb-16 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sky-400"
        >
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="text-xs uppercase tracking-widest font-semibold font-sans">Mainnet Live</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight font-sans"
        >
          Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-300">Stellar Network</span> with Unrivaled Fluidity
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          StellarFlow is the next-generation gateway for your digital assets. Secure, lightning-fast, and built for the future of decentralized finance on Stellar and Soroban.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto"
        >
          <button
            onClick={() => onNavigate('connect-wallet')}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-sky-500 to-indigo-600 hover:brightness-110 text-white font-bold rounded-xl shadow-lg shadow-sky-500/20 active:scale-95 transition-all text-center"
          >
            Connect Wallet
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-bold rounded-xl backdrop-blur-md active:scale-95 transition-all text-center"
          >
            Direct View
          </button>
        </motion.div>

        {/* Network Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.4 }}
          className="pt-8 flex items-center justify-center gap-8"
        >
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <Star className="text-[16px] text-gray-200 w-4 h-4 fill-white/10" />
            </span>
            <span className="text-xs uppercase tracking-widest text-gray-300 font-semibold">STELLAR</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <Zap className="text-[16px] text-sky-400 w-4 h-4 fill-sky-500/10" />
            </span>
            <span className="text-xs uppercase tracking-widest text-gray-300 font-semibold">SOROBAN</span>
          </div>
        </motion.div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-[#161B25]/70 backdrop-blur-md border border-white/5 p-8 rounded-3xl space-y-4 group hover:border-sky-500/30 transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Lightning Fast</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Settle transactions in seconds. The Stellar network's high throughput ensures your assets move at the speed of thought.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-[#161B25]/70 backdrop-blur-md border border-white/5 p-8 rounded-3xl space-y-4 group hover:border-purple-500/30 transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Micro-fees</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pay fractions of a cent per transaction. StellarFlow makes global payments affordable for everyone, everywhere.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-[#161B25]/70 backdrop-blur-md border border-white/5 p-8 rounded-3xl space-y-4 group hover:border-indigo-500/30 transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Fort Knox Security</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Self-custodial and open source. Your private keys never leave your device, protected by industry-leading encryption.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Visual Showcase Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 w-full">
        <div className="bg-[#161B25]/70 border border-white/5 rounded-[32px] overflow-hidden p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 backdrop-blur-md">
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">Advanced Portfolio Management</h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Monitor your XLM, USDC, and custom tokens across the Stellar ecosystem. StellarFlow provides deep insights into your transaction history and smart contract interactions.
            </p>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-sky-400 w-5 h-5 flex-shrink-0" />
                <span className="text-sm md:text-base">Real-time market data and price feeds</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-sky-400 w-5 h-5 flex-shrink-0" />
                <span className="text-sm md:text-base">Native Soroban smart contract support</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-sky-400 w-5 h-5 flex-shrink-0" />
                <span className="text-sm md:text-base">Integrated DEX with pathfinding liquidity</span>
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 relative flex justify-center items-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="relative w-full border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQmkoKGrm6KQkPZptr2PA6IwgQYJRtdlUW6C5ypZr4XvKii4PX9ORkHinH-lZ_PcUlTEM3nVztnz5jt__HL9QceqvchrT_FRd0bDWYrtEzG_R3i20LmsZyANK8p_AFTnywxmeQdaE9Xf6pT6A_GDRvyHbbUgypHs_q6VSIWfSDC_rJE3sOGoh7GcNNcaF_DG1QvCbhYkXzG4dYHvKq05Zdn00_IRLnfADobwdeC_sy9NQianzP7rYxrB4Ic3STBGPTw4c2G-UxyLE"
                alt="Fintech Tablet Display"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="hidden lg:flex absolute -bottom-4 -right-4 bg-[#11131a]/90 border border-white/10 p-5 rounded-2xl items-center gap-4 subtle-glow">
              <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400">
                <Star className="w-5 h-5 fill-sky-400/20" />
              </div>
              <div className="text-left select-none">
                <p className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">XLM BALANCE</p>
                <p className="font-mono text-sm font-semibold text-white">2,450.85 XLM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 text-center max-w-4xl mx-auto px-4 w-full">
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Ready to join the financial revolution?</h2>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-40 hover:opacity-80 transition-opacity">
            <span className="font-bold tracking-tighter text-xl text-white">STELLAR.ORG</span>
            <span className="font-bold tracking-tighter text-xl text-white">SOROBAN</span>
            <span className="font-bold tracking-tighter text-xl text-white">MERIDIAN</span>
            <span className="font-bold tracking-tighter text-xl text-white">LUMENSET</span>
          </div>
          <button
            onClick={() => onNavigate('connect-wallet')}
            className="px-12 py-4 bg-sky-400 text-black hover:bg-sky-300 font-bold rounded-xl text-lg hover:shadow-2xl hover:shadow-sky-400/20 active:scale-95 transition-all outline-none"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}
