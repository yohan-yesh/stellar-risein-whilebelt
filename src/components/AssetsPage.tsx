import { useState } from 'react';
import { Search, Compass, Star, TrendingUp, Info, HelpCircle } from 'lucide-react';
import { Asset, ViewState } from '../types';

interface AssetsPageProps {
  assets: Asset[];
  onNavigate: (view: ViewState) => void;
}

export default function AssetsPage({ assets, onNavigate }: AssetsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'native' | 'yield'>('all');

  const filteredAssets = assets.filter((asset) => {
    if (asset.balance <= 0) return false;

    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    if (selectedFilter === 'native') return matchesSearch && asset.type === 'native';
    if (selectedFilter === 'yield') return matchesSearch && !!asset.apr;
    return matchesSearch;
  });

  return (
    <div className="space-y-8 py-4">
      {/* Header Info */}
      <div className="text-left">
        <h2 className="text-3xl font-extrabold tracking-tight text-white">Trustlines & Assets</h2>
        <p className="text-gray-400 text-sm">Review your active balances, yields, and token distributions on the Stellar blockchain.</p>
      </div>

      {/* Top Asset Stats & Allocation Donut Chart */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        <div className="md:col-span-7 bg-[#161B25]/60 border border-white/5 p-6 rounded-[28px] flex flex-col justify-between space-y-6">
          <div className="text-left space-y-2">
            <span className="text-[10px] font-bold font-mono tracking-widest text-[#94a3b8]">STELLAR BALANCE</span>
            <div className="flex items-baseline gap-2">
              <h3 className="text-4xl font-extrabold text-white">
                {assets[0]?.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h3>
              <span className="text-sky-400 text-lg font-bold font-mono">XLM</span>
            </div>
            <p className="text-gray-500 text-xs">
              ≈ ${(assets[0]?.balance * assets[0]?.usdValue).toLocaleString(undefined, { minimumFractionDigits: 2 })} USD
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => onNavigate('send-xlm')}
              className="px-6 py-3 bg-sky-400 hover:bg-sky-300 text-black font-bold text-xs md:text-sm rounded-xl cursor-pointer select-none active:scale-95 transition-all text-center"
            >
              Send XLM
            </button>
            <button
              onClick={() => onNavigate('swap')}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs md:text-sm rounded-xl cursor-pointer select-none active:scale-95 transition-all text-center"
            >
              Swap Tokens
            </button>
          </div>
        </div>

        {/* Donut Allocation Graphic */}
        <div className="md:col-span-5 bg-[#161B25]/60 border border-white/5 p-6 rounded-[28px] text-center flex flex-col justify-center items-center relative">
          <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-4 text-left w-full">Asset Allocation</h4>

          {/* SVG Native Radial Segments */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            {(() => {
              const colors: Record<string, string> = {
                XLM: '#38bdf8', // sky-400
                USDC: '#a78bfa', // purple-400
                yXLM: '#7986cb', // indigo-like
                AQUA: '#00bcd4', // cyan-like
              };
              const colorList = ['#38bdf8', '#a78bfa', '#7986cb', '#00bcd4', '#fbbf24', '#10b981'];

              const totalValueUsd = assets.reduce((sum, asset) => sum + (asset.balance * asset.usdValue), 0);

              let cumulativeArcLength = 0;
              const radius = 40;
              const circumference = 2 * Math.PI * radius; // ~251.327

              const allocations = assets.map((asset, index) => {
                const value = asset.balance * asset.usdValue;
                const percentage = totalValueUsd > 0 ? (value / totalValueUsd) * 100 : 0;
                const arcLength = (percentage / 100) * circumference;
                const color = colors[asset.symbol] || colorList[index % colorList.length];
                const offset = -cumulativeArcLength;
                cumulativeArcLength += arcLength;

                return {
                  symbol: asset.symbol,
                  value,
                  percentage,
                  arcLength,
                  offset,
                  color,
                };
              }).filter(a => a.value > 0);

              const tokenCount = assets.filter(a => a.balance > 0).length;

              return (
                <>
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Outer track */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="10" />

                    {allocations.length === 0 ? (
                      // Fallback circle if empty
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="10"
                      />
                    ) : (
                      allocations.map((alloc) => (
                        <circle
                          key={alloc.symbol}
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                          stroke={alloc.color}
                          strokeWidth="10"
                          strokeDasharray={`${alloc.arcLength.toFixed(2)} ${circumference.toFixed(2)}`}
                          strokeDashoffset={alloc.offset.toFixed(2)}
                          className="transition-transform hover:scale-105 duration-300 pointer-events-auto origin-center"
                        />
                      ))
                    )}
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-xl font-extrabold text-white">{tokenCount}</span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">
                      {tokenCount === 1 ? 'Token' : 'Tokens'}
                    </span>
                  </div>
                </>
              );
            })()}
          </div>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-4 text-xs">
            {(() => {
              const colors: Record<string, string> = {
                XLM: '#38bdf8',
                USDC: '#a78bfa',
                yXLM: '#7986cb',
                AQUA: '#00bcd4',
              };
              const colorList = ['#38bdf8', '#a78bfa', '#7986cb', '#00bcd4', '#fbbf24', '#10b981'];

              const totalValueUsd = assets.reduce((sum, asset) => sum + (asset.balance * asset.usdValue), 0);

              const allocations = assets.map((asset, index) => {
                const value = asset.balance * asset.usdValue;
                const percentage = totalValueUsd > 0 ? (value / totalValueUsd) * 100 : 0;
                const color = colors[asset.symbol] || colorList[index % colorList.length];
                return {
                  symbol: asset.symbol,
                  value,
                  percentage,
                  color,
                };
              }).filter(a => a.value > 0);

              if (allocations.length === 0) {
                return <span className="text-gray-500 font-semibold">No assets to allocate</span>;
              }

              return allocations.map((alloc) => (
                <span key={alloc.symbol} className="flex items-center gap-1.5 font-sans font-semibold text-gray-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: alloc.color }} />
                  {alloc.symbol} ({alloc.percentage.toFixed(0)}%)
                </span>
              ));
            })()}
          </div>
        </div>
      </div>

      {/* Asset Grid and Filtering controls */}
      <div className="space-y-4">
        {/* Search controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search assets or enter token address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#161B25]/60 hover:bg-[#161B25]/80 focus:bg-[#161B25] border border-white/5 hover:border-white/10 focus:border-sky-500/30 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none transition-all placeholder:text-gray-500"
            />
          </div>

          {/* Filtering Chips */}
          <div className="flex items-center gap-2 self-start sm:self-auto overflow-x-auto w-full sm:w-auto">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 font-semibold text-xs rounded-xl cursor-pointer select-none transition-all border ${
                selectedFilter === 'all'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
              }`}
            >
              All Assets
            </button>
            <button
              onClick={() => setSelectedFilter('native')}
              className={`px-4 py-2 font-semibold text-xs rounded-xl cursor-pointer select-none transition-all border ${
                selectedFilter === 'native'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
              }`}
            >
              Native
            </button>
            <button
              onClick={() => setSelectedFilter('yield')}
              className={`px-4 py-2 font-semibold text-xs rounded-xl cursor-pointer select-none transition-all border ${
                selectedFilter === 'yield'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
              }`}
            >
              Yield Earning
            </button>
          </div>
        </div>

        {/* Assets List */}
        <div className="grid grid-cols-1 gap-4">
          {filteredAssets.map((asset) => {
            const assetTotalValue = asset.balance * asset.usdValue;
            return (
              <div
                key={asset.symbol}
                className="bg-[#161B25]/40 border border-white/5 hover:border-white/10 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
              >
                {/* Visual symbol and descriptive labels */}
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white font-mono font-bold border border-white/10">
                    {asset.symbol.slice(0, 3)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h4 className="text-base font-bold text-white">{asset.name}</h4>
                      <span className="font-mono text-xs text-gray-500 font-bold">{asset.symbol}</span>
                      {asset.apr && (
                        <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded">
                          {asset.apr} APY
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 font-sans">
                      {asset.issuer ? `Issuer: ${asset.issuer}` : 'Native Protocol Asset'}
                    </p>
                  </div>
                </div>

                {/* Balance values */}
                <div className="text-left sm:text-right flex sm:flex-col justify-between sm:justify-center items-center sm:items-end border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                  <p className="text-gray-400 font-mono text-xs sm:hidden">Balance</p>
                  <div>
                    <p className="font-mono text-lg font-bold text-white">
                      {asset.balance.toLocaleString(undefined, { minimumFractionDigits: asset.symbol === 'AQUA' ? 0 : 2 })}
                    </p>
                    <p className="text-xs text-gray-500">
                      ≈ ${assetTotalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })} USD
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredAssets.length === 0 && (
            <div className="py-12 text-center text-gray-500 text-sm">
              No assets matching the criteria were found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
