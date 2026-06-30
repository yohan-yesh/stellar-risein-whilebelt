import { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle, Flame, Shield, HelpCircle } from 'lucide-react';
import { ViewState } from '../types';

interface SyncPageProps {
  onNavigate: (view: ViewState) => void;
}

export default function SyncPage({ onNavigate }: SyncPageProps) {
  const [progress, setProgress] = useState(1);
  const [logFeed, setLogFeed] = useState<string[]>([]);

  // Simulation timeline for logs
  const milestones = [
    { threshold: 5, msg: 'Initializing provider websocket pipeline bounds...' },
    { threshold: 18, msg: 'Querying public address ledger status sequence...' },
    { threshold: 35, msg: 'Fetching native XLM balances...' },
    { threshold: 55, msg: 'Evaluating USDC ERC-20 client trustlines...' },
    { threshold: 72, msg: 'Evaluating yield metrics for yXLM holdings...' },
    { threshold: 88, msg: 'Evaluating Aquarius liquidity pools...' },
    { threshold: 97, msg: 'Re-aligning transaction history log hashes...' },
    { threshold: 100, msg: 'Synchronization finalized. Client state locked.' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }

        // Increment exponentially or linearly
        const nextProgress = prev + Math.floor(Math.random() * 8) + 2;
        const boundedNext = Math.min(100, nextProgress);

        // Check logs threshold
        const newLogs = milestones
          .filter((m) => prev < m.threshold && boundedNext >= m.threshold)
          .map((m) => m.msg);

        if (newLogs.length > 0) {
          setLogFeed((current) => [...current, ...newLogs]);
        }

        return boundedNext;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-md mx-auto py-8">
      <div className="bg-[#161B25]/80 border border-white/5 rounded-[32px] p-6 text-center space-y-6 shadow-2xl relative text-left">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-sky-400/20 to-transparent" />

        <div className="flex justify-between items-center pb-2 border-b border-white/5">
          <h2 className="text-xl font-bold text-white font-sans flex items-center gap-2">
            <RefreshCw className={`w-5 h-5 text-sky-400 ${progress < 100 ? 'animate-spin' : ''}`} />
            <span>Synchronizing Ledger</span>
          </h2>
          <span className="font-mono text-sm font-extrabold text-sky-400">{progress}%</span>
        </div>

        {/* Dynamic Horizontal Progress Bar */}
        <div className="w-full bg-[#11131a] rounded-full h-2.5 overflow-hidden border border-white/5">
          <div
            className="bg-gradient-to-r from-sky-400 to-indigo-500 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Operational logs terminal feed panel */}
        <div className="bg-black/40 border border-white/5 rounded-2xl p-4 h-[180px] overflow-y-auto font-mono text-[11px] leading-relaxed text-gray-400 text-left space-y-2">
          {logFeed.map((log, index) => (
            <div key={index} className="flex gap-2 items-start">
              <span className="text-gray-600 select-none">❯</span>
              <span className={index === logFeed.length - 1 ? 'text-sky-300 font-bold' : ''}>{log}</span>
            </div>
          ))}
          {/* Cursor loader caret indicator */}
          {progress < 100 && (
            <span className="inline-block w-1.5 h-3 bg-sky-400 animate-pulse ml-1" />
          )}
        </div>

        {/* Informational advice line inside sync box */}
        <div className="bg-[#11131a] p-4 rounded-xl flex gap-3 text-xs text-[#9cabbd] leading-normal items-center">
          <Shield className="w-5 h-5 text-[#9cbdfb] flex-shrink-0" />
          <p>
            Cryptographic signatures are local. Your confidential keys never get transmitted during syncing.
          </p>
        </div>

        <button
          onClick={() => onNavigate('dashboard')}
          disabled={progress < 100}
          className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 select-none cursor-pointer outline-none ${progress < 100
              ? 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
              : 'bg-white hover:bg-neutral-100 text-black shadow-lg hover:scale-[1.01] active:scale-95'
            }`}
        >
          {progress < 100 ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Fetching Stellar Validators...</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>Return to Workspace</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
