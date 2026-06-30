import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, ArrowDownLeft, TrendingUp, Sparkles, BookOpen, Clock, Lightbulb, HelpCircle } from 'lucide-react';
import { ViewState } from '../types';

interface ActivityAnalyticsProps {
  onNavigate: (view: ViewState) => void;
}

export default function ActivityAnalytics({ onNavigate }: ActivityAnalyticsProps) {
  const [timeframe, setTimeframe] = useState<'1W' | '1M' | '3M' | '1Y'>('1M');

  // Chart data points based on timeframe selection on active visual panels
  const chartPoints: Record<'1W' | '1M' | '3M' | '1Y', number[]> = {
    '1W': [40, 20, 80, 50, 90, 70, 110],
    '1M': [100, 120, 90, 140, 180, 150, 240, 210, 310, 280],
    '3M': [300, 340, 310, 390, 480, 420, 550, 510, 680, 610, 740, 780],
    '1Y': [1200, 1400, 1100, 1800, 2200, 1900, 2700, 2400, 3300, 2900, 3800, 4100],
  };

  const currentPoints = chartPoints[timeframe];
  const maxValue = Math.max(...currentPoints) * 1.15;
  const chartHeight = 160;
  const chartWidth = 500;

  // Convert points to SVG polyline coordinates
  const pointsString = currentPoints
    .map((val, idx) => {
      const x = (idx / (currentPoints.length - 1)) * chartWidth;
      const y = chartHeight - (val / maxValue) * chartHeight;
      return `${x},${y}`;
    })
    .join(' ');

  // Create area path coordinates for glowing gradient area look
  const firstPointX = 0;
  const firstPointY = chartHeight;
  const lastPointX = chartWidth;
  const lastPointY = chartHeight;
  const areaPathString = `M ${firstPointX},${firstPointY} L ${pointsString} L ${lastPointX},${lastPointY} Z`;

  return (
    <div className="space-y-8 py-4 text-left">
      {/* Back CTA */}
      <button
        onClick={() => onNavigate('dashboard')}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 text-sm transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Workspace</span>
      </button>

      {/* Header Info */}
      <div className="text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">Activity Analytics</h2>
          <p className="text-gray-400 text-sm">Visualize payments, fees, inflows, and asset trends on Stellar.</p>
        </div>

        {/* Timeframe selector */}
        <div className="flex bg-[#161B25]/80 p-1 rounded-xl border border-white/5 overflow-x-auto">
          {(['1W', '1M', '3M', '1Y'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-4 py-1.5 font-bold text-xs rounded-lg transition-all cursor-pointer select-none ${
                timeframe === t ? 'bg-[#3f51b5] text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Core Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#161B25]/60 border border-white/5 p-6 rounded-2xl flex gap-4 items-center">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
            <ArrowDownLeft className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Total Inflow</p>
            <p className="text-2xl font-extrabold text-white font-mono mt-0.5">$3,425.00</p>
            <p className="text-emerald-400 text-xs font-semibold mt-0.5 font-mono">+12.4% vs last term</p>
          </div>
        </div>

        <div className="bg-[#161B25]/60 border border-white/5 p-6 rounded-2xl flex gap-4 items-center">
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center flex-shrink-0">
            <ArrowUpRight className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Total Outflow</p>
            <p className="text-2xl font-extrabold text-white font-mono mt-0.5">$1,114.50</p>
            <p className="text-rose-400 text-xs font-semibold mt-0.5 font-mono">-4.2% vs last term</p>
          </div>
        </div>

        <div className="bg-[#161B25]/60 border border-white/5 p-6 rounded-2xl flex gap-4 items-center">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Net Growth</p>
            <p className="text-2xl font-extrabold text-white font-mono mt-0.5">$2,310.50</p>
            <p className="text-emerald-400 text-xs font-semibold mt-0.5 font-mono">+18.2% acceleration</p>
          </div>
        </div>
      </div>

      {/* Main Area: Area Chart Bento + Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Dynamic Area Chart Block */}
        <div className="lg:col-span-8 bg-[#161B25]/60 border border-white/5 p-6 rounded-[28px] flex flex-col justify-between space-y-6">
          <div className="flex justify-between items-center pb-2">
            <h3 className="text-lg font-bold text-white leading-none">Transaction Volume</h3>
            <span className="text-xs text-gray-500 font-mono">Stellar ledger sequence averages</span>
          </div>

          <div className="relative w-full h-[180px] pt-4">
            {/* SVG Glowing Area Path */}
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area */}
              <path d={areaPathString} fill="url(#chartGlow)" />

              {/* Polyline */}
              <polyline points={pointsString} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />

              {/* End pointer circle */}
              {currentPoints.length > 0 && (
                <circle
                  cx={chartWidth}
                  cy={chartHeight - (currentPoints[currentPoints.length - 1] / maxValue) * chartHeight}
                  r="6"
                  fill="#38bdf8"
                  stroke="#161B25"
                  strokeWidth="2.5"
                />
              )}
            </svg>
          </div>

          {/* Timeframe Label Feed */}
          <div className="flex justify-between text-xs text-gray-500 font-mono pt-2 border-t border-white/5">
            <span>START OF TERM</span>
            <span>HALF TERM</span>
            <span>CURRENT RECONCILIATION</span>
          </div>
        </div>

        {/* Smart Advisor & Analytics Cards */}
        <div className="lg:col-span-4 bg-[#161B25]/60 border border-white/5 p-6 rounded-[28px] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex gap-2 items-center">
              <HelpCircle className="w-5 h-5 text-sky-400" />
              <h3 className="text-base font-bold text-white font-sans">Smart Advisor</h3>
            </div>

            <div className="bg-[#11131a] p-4 rounded-xl border border-white/5 space-y-3">
              <div className="flex gap-2 items-start text-xs text-emerald-400 font-semibold font-mono leading-relaxed">
                <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5 fill-emerald-500/10 animate-pulse" />
                <span>Yield optimization available!</span>
              </div>
              <p className="text-xs text-gray-400 leading-normal">
                You currently hold <span className="text-white font-semibold">5,000 yXLM</span> yielding <span className="text-emerald-400 font-bold">5.2% APY</span>. Committing an additional 2,000 XLM into deposit targets compiles cumulative returns by 14% annually.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2 items-center">
              <Lightbulb className="text-purple-400 w-5 h-5" />
              <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">Savings insights</span>
            </div>
            <p className="text-xs text-gray-500 leading-normal">
              Network micro-routing has bypassed $41.28 in surge rates of concurrent path discovery swaps over this active calendar cycles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
