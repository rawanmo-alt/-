import React, { useState } from 'react';
import { ScannerResult, MarketCategory, TimeFrame } from '../types';
import { MOCK_SCANNER_RESULTS } from '../data/mockMarketData';
import {
  ScanEye,
  Filter,
  Search,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  SlidersHorizontal,
  RefreshCcw
} from 'lucide-react';

interface AIScannerPanelProps {
  onSelectSymbolBySymbol: (symbolStr: string) => void;
  lang: 'ar' | 'en';
}

export const AIScannerPanel: React.FC<AIScannerPanelProps> = ({
  onSelectSymbolBySymbol,
  lang,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | 'all'>('all');
  const [selectedPattern, setSelectedPattern] = useState<string>('all');
  const [results, setResults] = useState<ScannerResult[]>(MOCK_SCANNER_RESULTS);
  const [isScanning, setIsScanning] = useState(false);

  const patterns = [
    'all',
    'Fair Value Gap (FVG)',
    'Order Block (OB)',
    'Breakout',
    'Liquidity Grab',
    'Bull Flag',
    'Fake Breakout',
    'Market Structure Shift',
    'Wyckoff Accumulation',
    'Head & Shoulders',
  ];

  const handleRunScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 800);
  };

  const filteredResults = results.filter((r) => {
    if (selectedCategory !== 'all' && r.category !== selectedCategory) return false;
    if (selectedPattern !== 'all' && r.pattern !== selectedPattern) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
            <ScanEye className="w-6 h-6 text-cyan-400" />
            {lang === 'ar' ? 'الماسح الآلي المتقدم (AI Scanner & Screener)' : 'AI Scanner & Pattern Screener'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar'
              ? 'فحص تلقائي شامل لجميع الأسواق لاكتشاف نماذج SMC, ICT, Order Blocks, FVG, Wyckoff والكسور الحقيقية'
              : 'Automated multi-asset pattern recognition engine detecting SMC, ICT, FVG & Order Blocks'}
          </p>
        </div>

        <button
          onClick={handleRunScan}
          disabled={isScanning}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 hover:opacity-95 transition disabled:opacity-50 shrink-0"
        >
          <RefreshCcw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          <span>
            {isScanning
              ? lang === 'ar'
                ? 'جاري فحص جميع الأسواق...'
                : 'Scanning All Markets...'
              : lang === 'ar'
              ? 'إعادة فحص الأسواق الآن'
              : 'Scan Markets Now'}
          </span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center gap-4 text-xs">
        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium">{lang === 'ar' ? 'السوق:' : 'Market:'}</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as any)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="all">{lang === 'ar' ? 'جميع الأسواق' : 'All Markets'}</option>
            <option value="crypto">Crypto</option>
            <option value="stocks">Stocks</option>
            <option value="forex">Forex</option>
            <option value="commodities">Commodities</option>
          </select>
        </div>

        {/* Pattern Filter */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium">{lang === 'ar' ? 'النموذج:' : 'Pattern:'}</span>
          <select
            value={selectedPattern}
            onChange={(e) => setSelectedPattern(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            {patterns.map((p) => (
              <option key={p} value={p}>
                {p === 'all' ? (lang === 'ar' ? 'جميع النماذج' : 'All Patterns') : p}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Scanner Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResults.map((item) => {
          const isBull = item.direction === 'BULLISH';
          return (
            <div
              key={item.id}
              onClick={() => onSelectSymbolBySymbol(item.symbol)}
              className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-5 shadow-lg space-y-3 cursor-pointer transition group relative overflow-hidden"
            >
              <div
                className={`absolute top-0 right-0 w-2 h-full ${
                  isBull ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              ></div>

              {/* Symbol & Direction Badge */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-100 font-mono group-hover:text-indigo-400 transition">
                    {item.symbol}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Timeframe: {item.timeframe} | Category: {item.category}
                  </span>
                </div>

                <div
                  className={`px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1 ${
                    isBull
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {isBull ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  <span>{item.direction}</span>
                </div>
              </div>

              {/* Pattern Name & Confidence */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-xs font-bold text-cyan-300">{item.pattern}</span>
                <span className="text-xs font-extrabold text-indigo-300 font-mono">
                  {item.confidence}% Match
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === 'ar' ? item.descriptionAr : item.descriptionEn}
              </p>

              {/* Footer info */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {item.detectedAt}
                </span>
                <span className="font-mono">Price: ${item.priceAtDetection}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
