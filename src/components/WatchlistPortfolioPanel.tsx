import React, { useState } from 'react';
import { SymbolInfo, PortfolioItem, MarketCategory } from '../types';
import { MOCK_PORTFOLIO } from '../data/mockMarketData';
import {
  Briefcase,
  Star,
  TrendingUp,
  TrendingDown,
  PieChart,
  Sparkles,
  Plus,
  Trash2,
  DollarSign
} from 'lucide-react';

interface WatchlistPortfolioPanelProps {
  symbols: SymbolInfo[];
  selectedSymbol: SymbolInfo;
  onSelectSymbol: (symbol: SymbolInfo) => void;
  lang: 'ar' | 'en';
}

export const WatchlistPortfolioPanel: React.FC<WatchlistPortfolioPanelProps> = ({
  symbols,
  selectedSymbol,
  onSelectSymbol,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'watchlist' | 'portfolio'>('watchlist');
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(MOCK_PORTFOLIO);
  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | 'all'>('all');

  const filteredSymbols = symbols.filter(
    (s) => selectedCategory === 'all' || s.category === selectedCategory
  );

  const totalPortfolioValue = portfolio.reduce((acc, item) => acc + item.currentValue, 0);
  const totalPortfolioPnL = portfolio.reduce((acc, item) => acc + item.pnl, 0);

  return (
    <div className="space-y-6">
      {/* Top Tab Switcher */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('watchlist')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeTab === 'watchlist'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>{lang === 'ar' ? 'قائمة المراقبة (Watchlist)' : 'Watchlist'}</span>
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeTab === 'portfolio'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Briefcase className="w-4 h-4 text-cyan-400" />
            <span>{lang === 'ar' ? 'إدارة المحفظة الاستثمارية (Portfolio)' : 'Portfolio Management'}</span>
          </button>
        </div>
      </div>

      {activeTab === 'watchlist' ? (
        /* WATCHLIST VIEW */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {['all', 'crypto', 'stocks', 'forex', 'commodities', 'indices'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase transition ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Symbols Table */}
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 pb-2 font-semibold">
                  <th className="pb-3 pr-4">Symbol</th>
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3">24h Change</th>
                  <th className="pb-3">24h Volume</th>
                  <th className="pb-3 pl-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {filteredSymbols.map((sym) => {
                  const isPos = sym.change24h >= 0;
                  const isSelected = selectedSymbol.id === sym.id;
                  return (
                    <tr
                      key={sym.id}
                      onClick={() => onSelectSymbol(sym)}
                      className={`hover:bg-slate-800/50 cursor-pointer transition ${
                        isSelected ? 'bg-indigo-950/40 border-r-4 border-r-indigo-500' : ''
                      }`}
                    >
                      <td className="py-3.5 pr-4 font-bold text-slate-100 flex items-center gap-2">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                        <span>{sym.symbol}</span>
                      </td>
                      <td className="py-3.5 text-slate-300 font-sans">{sym.name}</td>
                      <td className="py-3.5 font-bold text-slate-100">${sym.price.toLocaleString()}</td>
                      <td className={`py-3.5 font-bold ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isPos ? '+' : ''}{sym.change24h}%
                      </td>
                      <td className="py-3.5 text-slate-400">${(sym.volume24h / 1e6).toFixed(1)}M</td>
                      <td className="py-3.5 pl-4">
                        <span className="px-2.5 py-1 rounded bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold">
                          {lang === 'ar' ? 'عرض الرسم' : 'Chart'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* PORTFOLIO VIEW */
        <div className="space-y-6">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
              <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'القيمة الإجمالية للمحفظة:' : 'Total Portfolio Value:'}</span>
              <div className="text-2xl font-black text-slate-100 font-mono mt-1">
                ${totalPortfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
              <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'إجمالي الأرباح/الخسائر غير المحققة:' : 'Total Unreleased PnL:'}</span>
              <div className={`text-2xl font-black font-mono mt-1 ${totalPortfolioPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {totalPortfolioPnL >= 0 ? '+' : ''}${totalPortfolioPnL.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'توصية الذكاء الاصطناعي:' : 'AI Rebalancing Advice:'}</span>
                <span className="text-xs font-bold text-emerald-400 mt-1 block">
                  {lang === 'ar' ? 'المحفظة متوازنة ومستقرة' : 'Optimal Asset Distribution'}
                </span>
              </div>
              <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
          </div>

          {/* Holdings Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-slate-200">
              {lang === 'ar' ? 'الأصول الممسوكة بالمحفظة:' : 'Current Holdings:'}
            </h3>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800 pb-2 font-semibold">
                    <th className="pb-3 pr-4">Asset</th>
                    <th className="pb-3">Quantity</th>
                    <th className="pb-3">Avg Buy Price</th>
                    <th className="pb-3">Current Price</th>
                    <th className="pb-3">Total Value</th>
                    <th className="pb-3">PnL ($)</th>
                    <th className="pb-3 pl-4">Allocation %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {portfolio.map((item) => {
                    const isPos = item.pnl >= 0;
                    return (
                      <tr key={item.id} className="hover:bg-slate-800/40">
                        <td className="py-3.5 pr-4 font-bold text-slate-100">{item.symbol}</td>
                        <td className="py-3.5 text-slate-200">{item.quantity}</td>
                        <td className="py-3.5 text-slate-400">${item.avgBuyPrice}</td>
                        <td className="py-3.5 text-slate-200">${item.currentPrice}</td>
                        <td className="py-3.5 font-bold text-slate-100">${item.currentValue.toLocaleString()}</td>
                        <td className={`py-3.5 font-bold ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isPos ? '+' : ''}${item.pnl.toLocaleString()} ({item.pnlPercent}%)
                        </td>
                        <td className="py-3.5 pl-4 text-cyan-300 font-bold">{item.allocationPercent}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
