import React, { useState } from 'react';
import {
  TrendingUp,
  Activity,
  Calendar,
  Globe,
  Bell,
  Search,
  Zap,
  ShieldAlert,
  SlidersHorizontal,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { SymbolInfo, MarketCategory } from '../types';

interface HeaderProps {
  symbols: SymbolInfo[];
  selectedSymbol: SymbolInfo;
  onSelectSymbol: (symbol: SymbolInfo) => void;
  lang: 'ar' | 'en';
  onToggleLang: () => void;
  activeCategory: MarketCategory | 'all';
  onSelectCategory: (cat: MarketCategory | 'all') => void;
  onOpenEconomicCalendar: () => void;
  subscriptionPlan: string;
}

export const Header: React.FC<HeaderProps> = ({
  symbols,
  selectedSymbol,
  onSelectSymbol,
  lang,
  onToggleLang,
  activeCategory,
  onSelectCategory,
  onOpenEconomicCalendar,
  subscriptionPlan,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const filteredSymbols = symbols.filter(
    (s) =>
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories: { id: MarketCategory | 'all'; labelAr: string; labelEn: string }[] = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All' },
    { id: 'crypto', labelAr: 'العملات الرقمية', labelEn: 'Crypto' },
    { id: 'stocks', labelAr: 'الأسهم العالمية', labelEn: 'Stocks' },
    { id: 'forex', labelAr: 'الفوركس', labelEn: 'Forex' },
    { id: 'commodities', labelAr: 'السلع والذهب', labelEn: 'Commodities' },
    { id: 'indices', labelAr: 'المؤشرات', labelEn: 'Indices' },
    { id: 'futures', labelAr: 'العقود الآجلة', labelEn: 'Futures' },
    { id: 'options', labelAr: 'الخيارات', labelEn: 'Options' },
  ];

  return (
    <header className="bg-slate-900/95 border-b border-slate-800 backdrop-blur sticky top-0 z-40 text-slate-100" id="main-header">
      {/* Top Ticker Tape Scroll */}
      <div className="bg-slate-950/80 border-b border-slate-800/80 py-1.5 px-4 text-xs overflow-x-auto no-scrollbar flex items-center space-x-6 space-x-reverse whitespace-nowrap">
        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px] shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          {lang === 'ar' ? 'بث البيانات اللحظي (Real-Time Live Feed):' : 'Real-Time Feed:'}
        </div>

        {symbols.slice(0, 10).map((sym) => {
          const isPos = sym.change24h >= 0;
          return (
            <button
              key={sym.id}
              onClick={() => onSelectSymbol(sym)}
              className={`flex items-center gap-2 px-2.5 py-0.5 rounded transition hover:bg-slate-800/60 ${
                selectedSymbol.id === sym.id ? 'bg-indigo-950/80 border border-indigo-500/40' : ''
              }`}
            >
              <span className="font-semibold text-slate-200">{sym.symbol}</span>
              <span className="text-slate-300 font-mono">${sym.price.toLocaleString()}</span>
              <span className={`font-medium flex items-center gap-0.5 ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isPos ? '+' : ''}
                {sym.change24h}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Header Bar */}
      <div className="max-w-[1920px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Brand & Market Category Filter */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Zap className="w-5.5 h-5.5 text-cyan-400 fill-cyan-400/20" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  QuantAI
                </h1>
                <span className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  PRO v4.2
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {lang === 'ar' ? 'منصة التنبؤ بالأسعار والتحليل الكمي بالذكاء الاصطناعي' : 'AI Market Forecasting & Quant Intelligence'}
              </p>
            </div>
          </div>

          {/* Market Tabs */}
          <div className="hidden xl:flex items-center gap-1 bg-slate-950/60 p-1 rounded-lg border border-slate-800/80">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                  activeCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {lang === 'ar' ? cat.labelAr : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="relative flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={
                lang === 'ar'
                  ? 'ابحث عن سهم، عملة رقمية، زوج فوركس، الذهب... (مثال: BTC, NVDA, EUR/USD)'
                  : 'Search symbol, stock, crypto, forex, gold... (e.g., BTC, NVDA)'
              }
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              className="w-full bg-slate-950/80 border border-slate-800 rounded-lg pr-9 pl-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* Search Dropdown */}
          {showSearchDropdown && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 max-h-72 overflow-y-auto divide-y divide-slate-800/50">
              {filteredSymbols.length > 0 ? (
                filteredSymbols.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      onSelectSymbol(s);
                      setShowSearchDropdown(false);
                      setSearchQuery('');
                    }}
                    className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-slate-800/70 text-right transition"
                  >
                    <div>
                      <div className="font-semibold text-xs text-slate-200">{s.symbol}</div>
                      <div className="text-[11px] text-slate-400">{s.name}</div>
                    </div>
                    <div className="text-left font-mono text-xs">
                      <div className="text-slate-200">${s.price.toLocaleString()}</div>
                      <div className={s.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                        {s.change24h >= 0 ? '+' : ''}
                        {s.change24h}%
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">
                  {lang === 'ar' ? 'لا توجد نتائج مطابقة' : 'No matching symbols'}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center gap-3">
          {/* Economic Calendar Trigger */}
          <button
            onClick={onOpenEconomicCalendar}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs text-slate-200 hover:bg-slate-700 transition"
            title={lang === 'ar' ? 'التقويم الاقتصادي اللحظي' : 'Economic Calendar'}
          >
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline font-medium">
              {lang === 'ar' ? 'التقويم الاقتصادي' : 'Calendar'}
            </span>
          </button>

          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
          </button>

          {/* Plan Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>{subscriptionPlan}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
