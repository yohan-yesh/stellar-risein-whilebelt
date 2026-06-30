import { Wallet, Cloud, Rocket, QrCode, ShieldAlert, ArrowRight, Check } from 'lucide-react';
import { ViewState } from '../types';

interface ConnectWalletPageProps {
  onConnect: (provider: 'Freighter' | 'Albedo' | 'Rabet') => void;
}

export default function ConnectWalletPage({ onConnect }: ConnectWalletPageProps) {
  return (
    <div className="space-y-12 py-6">
      {/* Glow Effects */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-sky-500/5 blur-[80px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-[300px] h-[300px] bg-purple-500/5 blur-[80px] rounded-full -z-10 pointer-events-none" />

      {/* Hero Header */}
      <div className="text-left py-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2 leading-tight">Connect Your Wallet</h1>
        <p className="text-gray-400 text-lg">Select a wallet provider to access the Stellar ecosystem.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Wallet Providers Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Freighter (Recommended) */}
          <div
            onClick={() => onConnect('Freighter')}
            className="group relative bg-[#161B25]/70 border border-sky-500/40 rounded-3xl p-6 cursor-pointer flex flex-col justify-between h-[320px] transition-all hover:bg-[#161B25]/90 hover:border-sky-400 hover:shadow-[0_4px_30px_rgba(56,189,248,0.15)] ring-1 ring-sky-500/20"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-sky-500/10 rounded-xl flex items-center justify-center border border-sky-500/20 text-sky-400">
                  <Wallet className="w-8 h-8" />
                </div>
                <span className="bg-sky-500/10 text-sky-400 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                  Recommended
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Freighter</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                The most secure browser extension for the Stellar network.
              </p>
            </div>
            <button className="w-full bg-sky-400 group-hover:bg-sky-300 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all transition-colors mt-6 font-semibold select-none">
              Select Wallet
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Albedo */}
          <div
            onClick={() => onConnect('Albedo')}
            className="group relative bg-[#161B25]/70 border border-white/10 rounded-3xl p-6 cursor-pointer flex flex-col justify-between h-[320px] transition-all hover:bg-[#161B25]/90 hover:border-sky-500/40"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 text-gray-400 group-hover:text-sky-400 group-hover:bg-sky-500/10 transition-colors">
                  <Cloud className="w-8 h-8" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Albedo</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Cloud-based signing and transaction management for Stellar.
              </p>
            </div>
            <button className="w-full border border-white/10 hover:border-white/20 text-white font-bold py-3 rounded-xl transition-all mt-6 font-semibold select-none group-hover:bg-white/5">
              Select Wallet
            </button>
          </div>

          {/* Rabet */}
          <div
            onClick={() => onConnect('Rabet')}
            className="group relative bg-[#161B25]/70 border border-white/10 rounded-3xl p-6 cursor-pointer flex flex-col justify-between h-[320px] transition-all hover:bg-[#161B25]/90 hover:border-sky-500/40"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 text-gray-400 group-hover:text-sky-400 group-hover:bg-sky-500/10 transition-colors">
                  <Rocket className="w-8 h-8" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Rabet</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                A lightweight open-source wallet for the Stellar network.
              </p>
            </div>
            <button className="w-full border border-white/10 hover:border-white/20 text-white font-bold py-3 rounded-xl transition-all mt-6 font-semibold select-none group-hover:bg-white/5">
              Select Wallet
            </button>
          </div>

         
        </div>

        {/* Right Sidebar: Guidelines and Info */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-[#161B25]/70 border border-white/5 rounded-3xl p-6 space-y-6 relative overflow-hidden backdrop-blur-md">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-white/10 to-transparent" />
            <h4 className="text-xl font-bold text-white mb-4">How it works</h4>
            <ul className="space-y-6 text-left">
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-sky-500/10 text-sky-400 flex items-center justify-center flex-shrink-0 font-bold font-mono">
                  1
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Pick a Provider</p>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    Choose the wallet where your XLM or assets are stored.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-sky-500/10 text-sky-400 flex items-center justify-center flex-shrink-0 font-bold font-mono">
                  2
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Approve Permission</p>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    Confirm the connection request in your wallet extension or app.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-sky-500/10 text-sky-400 flex items-center justify-center flex-shrink-0 font-bold font-mono">
                  3
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Access Assets</p>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    Once connected, you can start swapping and managing your assets.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-sky-500/5 border border-sky-500/20 rounded-3xl p-6">
            <div className="flex gap-4">
              <ShieldAlert className="text-sky-400 w-6 h-6 flex-shrink-0" />
              <div className="text-left">
                <p className="font-bold text-white mb-1">Your assets are safe</p>
                <p className="text-gray-400 text-xs leading-relaxed">
                  StellarFlow never stores your private keys or backup phrase. You always maintain 100% control of your funds.
                </p>
              </div>
            </div>
          </div>

          {/* Futuristic Network Graphic */}
          <div className="relative overflow-hidden rounded-3xl h-48 border border-white/5">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBLl9mRLybIocMBRF_T66dyEnGcr6ioViTb4PDua0Nrs1fhN-KAUi24rCb0rH6DsBy7v4d7yNjtgQiMlu9QRdiR5wf4wBqHRswu_JrVfLR2qiM0FGbdhXAMut7fKQ_xLk_tP_SVBKdTFLAaJm4o0oqlY3rR5HNOkL5fD0tXmxkstaFeqan8sdACU4t5h49L1ZITVZvE-iiQRIdkaSHTOEgnBNObrgXK0DODHoynUwAsMOqG6NK0BXxomRIgBTgSyzRAUeq-m0u0z0Y')`,
              }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex items-end p-6 text-left">
              <p className="text-white text-sm font-semibold">
                New to Stellar? <a href="https://stellar.org" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">Learn more</a>
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom: Comparison Table */}
      <section className="pt-10">
        <div className="text-left mb-6">
          <h2 className="text-2xl font-bold text-white">Wallet Comparison</h2>
          <p className="text-gray-400 text-sm">Find the right fit for your trading style.</p>
        </div>
        <div className="overflow-x-auto rounded-3xl border border-white/5 bg-[#161B25]/30">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/5 font-mono text-xs uppercase tracking-widest text-gray-400 font-bold select-none">
                <th className="p-6">Feature</th>
                <th className="p-6 text-sky-400 font-bold">Freighter</th>
                <th className="p-6">Albedo</th>
                <th className="p-6">Rabet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm text-gray-300">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-6 font-semibold text-white">Type</td>
                <td className="p-6">Browser Extension</td>
                <td className="p-6">Web/Cloud</td>
                <td className="p-6">Browser Extension</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-6 font-semibold text-white">Hardware Support</td>
                <td className="p-6">
                  <span className="inline-flex items-center gap-1.5 text-sky-400 font-semibold text-xs">
                    <Check className="w-4 h-4" /> Ledger
                  </span>
                </td>
                <td className="p-6 text-gray-500">Limited</td>
                <td className="p-6">
                  <span className="inline-flex items-center gap-1.5 text-sky-400 font-semibold text-xs">
                    <Check className="w-4 h-4" /> Ledger
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-6 font-semibold text-white">SEP Support</td>
                <td className="p-6">Full (SEP-10, 12, 24)</td>
                <td className="p-6">Full (SEP-10, 07)</td>
                <td className="p-6">Standard</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-6 font-semibold text-white">Open Source</td>
                <td className="p-6"><Check className="w-5 h-5 text-sky-400" /></td>
                <td className="p-6"><Check className="w-5 h-5 text-sky-400" /></td>
                <td className="p-6"><Check className="w-5 h-5 text-sky-400" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
