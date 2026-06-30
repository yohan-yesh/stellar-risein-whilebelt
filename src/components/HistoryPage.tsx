import { useState } from 'react';
import { Search, Download, ArrowUpRight, ArrowDownLeft, RefreshCw, ChevronRight } from 'lucide-react';
import { Transaction, ViewState } from '../types';

interface HistoryPageProps {
  transactions: Transaction[];
  onSelectTransaction: (tx: Transaction) => void;
  onNavigate: (view: ViewState) => void;
}

export default function HistoryPage({ transactions, onSelectTransaction, onNavigate }: HistoryPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'send' | 'receive' | 'swap'>('all');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.fromAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.toAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.memo && tx.memo.toLowerCase().includes(searchTerm.toLowerCase()));

    if (activeFilter === 'all') return matchesSearch;
    return matchesSearch && tx.type === activeFilter;
  });

  const handleExport = () => {
    // Generate CSV and download
    const headers = 'ID,Type,Asset,Amount,From,To,Timestamp,Status,Hash,Fee\n';
    const rows = filteredTransactions
      .map(
        (tx) =>
          `"${tx.id}","${tx.type}","${tx.asset}",${tx.amount},"${tx.fromAddress}","${tx.toAddress}","${tx.timestamp}","${tx.status}","${tx.hash}",${tx.fee}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', 'stellarflow_transactions.csv');
    a.click();
  };

  return (
    <div className="space-y-8 py-4">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-1">Ledger Activity</h2>
          <p className="text-gray-400 text-sm">Full list of historic actions and transactions registered on the Stellar blockchain.</p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-xs rounded-xl cursor-pointer select-none active:scale-95 transition-all w-full sm:w-auto text-center justify-center"
        >
          <Download className="w-4 h-4 text-sky-400" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search memo, hash, address or sequence..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#161B25]/60 hover:bg-[#161B25]/80 focus:bg-[#161B25] border border-white/5 hover:border-white/10 focus:border-sky-500/30 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none transition-all placeholder:text-gray-500 font-sans"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 font-semibold text-xs rounded-xl cursor-pointer select-none transition-all border ${
              activeFilter === 'all'
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
            }`}
          >
            All Updates
          </button>
          <button
            onClick={() => setActiveFilter('send')}
            className={`px-4 py-2 font-semibold text-xs rounded-xl cursor-pointer select-none transition-all border ${
              activeFilter === 'send'
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
            }`}
          >
            Outgoing
          </button>
          <button
            onClick={() => setActiveFilter('receive')}
            className={`px-4 py-2 font-semibold text-xs rounded-xl cursor-pointer select-none transition-all border ${
              activeFilter === 'receive'
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
            }`}
          >
            Incoming
          </button>
          <button
            onClick={() => setActiveFilter('swap')}
            className={`px-4 py-2 font-semibold text-xs rounded-xl cursor-pointer select-none transition-all border ${
              activeFilter === 'swap'
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
            }`}
          >
            Swaps
          </button>
        </div>
      </div>

      {/* Operations List inside structured card container */}
      <div className="bg-[#161B25]/40 border border-white/5 rounded-3xl overflow-hidden divide-y divide-white/5 text-left">
        {filteredTransactions.map((tx) => {
          const isSent = tx.type === 'send';
          const isSwap = tx.type === 'swap';
          let typeText = 'Received';
          let amountSign = '+';
          let Icon = ArrowDownLeft;
          let iconColor = 'text-emerald-400 bg-emerald-500/10';

          if (isSent) {
            typeText = 'Sent';
            amountSign = '-';
            Icon = ArrowUpRight;
            iconColor = 'text-sky-400 bg-sky-500/10';
          } else if (isSwap) {
            typeText = 'Swapped';
            amountSign = '';
            Icon = RefreshCw;
            iconColor = 'text-purple-400 bg-purple-500/10';
          }

          return (
            <div
              key={tx.id}
              onClick={() => {
                onSelectTransaction(tx);
                onNavigate('transaction-details');
              }}
              className="flex justify-between items-center p-5 hover:bg-white/5 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl ${iconColor} flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105`}>
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base">
                    {isSwap ? `${tx.fromAsset} ➔ ${tx.toAsset}` : `${typeText} ${tx.asset}`}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5 text-xs text-gray-500">
                    <span>{tx.timestamp}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-700" />
                    <span>Ledger: #{tx.ledger}</span>
                    {tx.memo && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-gray-700" />
                        <span className="bg-white/5 px-2 py-0.5 rounded text-gray-400 font-medium">
                          Memo: {tx.memo}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div className="space-y-1">
                  <p className={`font-mono text-sm md:text-base font-bold ${isSwap ? 'text-purple-300' : isSent ? 'text-sky-300' : 'text-emerald-300'}`}>
                    {amountSign}
                    {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {isSwap ? tx.toAsset : tx.asset}
                  </p>
                  <span className={`inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider ${
                    tx.status === 'success' ? 'text-emerald-400' : tx.status === 'failed' ? 'text-rose-400' : 'text-amber-400'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      tx.status === 'success' ? 'bg-emerald-400' : tx.status === 'failed' ? 'bg-rose-400' : 'bg-amber-400 animate-pulse'
                    }`} />
                    {tx.status}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-600 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          );
        })}

        {filteredTransactions.length === 0 && (
          <div className="py-20 text-center text-gray-500 text-sm">
            No transactions found for the active query filters.
          </div>
        )}
      </div>
    </div>
  );
}
