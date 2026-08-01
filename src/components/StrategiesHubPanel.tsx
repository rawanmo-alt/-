import React, { useState } from 'react';
import { AssetClassType, StrategyItem, TimeFrame } from '../types';
import { MODERN_STRATEGIES_LIST } from '../data/mockStrategiesData';
import {
  Compass,
  Zap,
  Target,
  ShieldAlert,
  TrendingUp,
  BarChart3,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  Filter,
  Search,
  Sparkles,
  Award,
  Play,
  Bell,
  Sliders,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Coins,
  Globe,
  DollarSign
} from 'lucide-react';

interface StrategiesHubPanelProps {
  onSelectSymbolBySymbol: (symbolStr: string) => void;
  onNavigateToBacktest?: (strategyId: string) => void;
  lang: 'ar' | 'en';
}

export const StrategiesHubPanel: React.FC<StrategiesHubPanelProps> = ({
  onSelectSymbolBySymbol,
  onNavigateToBacktest,
  lang,
}) => {
  const [activeAssetTab, setActiveAssetTab] = useState<AssetClassType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');
  const [expandedStrategyId, setExpandedStrategyId] = useState<string | null>('gold-smc-london-sweep');

  // Asset category definitions with badges & counts
  const categories = [
    { id: 'ALL', nameAr: 'جميع الاستراتيجيات', nameEn: 'All Strategies', icon: Compass, color: 'from-indigo-600 to-cyan-500' },
    { id: 'GOLD', nameAr: 'استراتيجيات الذهب والسلع (Gold)', nameEn: 'Gold & Commodities', icon: Sparkles, color: 'from-amber-500 to-yellow-600' },
    { id: 'STOCKS', nameAr: 'استراتيجيات الأسهم (Stocks)', nameEn: 'Stocks & Equities', icon: TrendingUp, color: 'from-blue-600 to-indigo-600' },
    { id: 'CRYPTO', nameAr: 'استراتيجيات الكريبتو (Crypto)', nameEn: 'Crypto Assets', icon: Zap, color: 'from-purple-600 to-pink-600' },
    { id: 'FOREX', nameAr: 'استراتيجيات الفوركس (Forex)', nameEn: 'Forex Currencies', icon: Globe, color: 'from-emerald-600 to-teal-600' },
  ];

  const filteredStrategies = MODERN_STRATEGIES_LIST.filter((st) => {
    if (activeAssetTab !== 'ALL' && st.assetClass !== activeAssetTab) return false;
    if (selectedRisk !== 'ALL' && st.riskLevel !== selectedRisk) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = st.titleAr.toLowerCase().includes(q) || st.titleEn.toLowerCase().includes(q);
      const matchBadge = st.badge.toLowerCase().includes(q);
      const matchSymbol = st.recommendedSymbols.some((s) => s.toLowerCase().includes(q));
      if (!matchTitle && !matchBadge && !matchSymbol) return false;
    }
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedStrategyId(expandedStrategyId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-indigo-500 to-cyan-500"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Compass className="w-6 h-6" />
              </span>
              <div>
                <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
                  {lang === 'ar' ? 'مركز استراتيجيات التداول الحديثة والمخصصة' : 'Modern Specialized Trading Strategies Hub'}
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{lang === 'ar' ? 'محدثة للأسواق 2026' : '2026 Institutional Grade'}</span>
                  </span>
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'استراتيجيات متطورة مقسّمة ومصممة خصيصاً وفقاً لنوع الأصل (الذهب، الأسهم القيادية، العملات الرقمية، والفوركس) تعتمد على التدفقات المؤسسية، SMC، خيارات GEX، وأون شين.'
                    : 'Asset-specific modern strategies tailored for Gold, Mega-cap Stocks, Crypto, and Forex using SMC, Dark Pool GEX, On-chain & Macro Matrix.'}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center gap-3 bg-slate-950/80 p-3 rounded-2xl border border-slate-800 shrink-0">
            <div className="text-center px-3 border-r border-slate-800/80">
              <div className="text-[10px] text-slate-400">{lang === 'ar' ? 'إجمالي الاستراتيجيات' : 'Total Strategies'}</div>
              <div className="text-base font-black text-amber-400 font-mono">{MODERN_STRATEGIES_LIST.length}</div>
            </div>
            <div className="text-center px-3 border-r border-slate-800/80">
              <div className="text-[10px] text-slate-400">{lang === 'ar' ? 'متوسط نسبة النجاح' : 'Avg Win Rate'}</div>
              <div className="text-base font-black text-emerald-400 font-mono">85.2%</div>
            </div>
            <div className="text-center px-3">
              <div className="text-[10px] text-slate-400">{lang === 'ar' ? 'إشارات حية' : 'Active Signals'}</div>
              <div className="text-base font-black text-cyan-400 font-mono flex items-center gap-1 justify-center">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                <span>{MODERN_STRATEGIES_LIST.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Asset Categories Filter Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {categories.map((cat) => {
          const isActive = activeAssetTab === cat.id;
          const Icon = cat.icon;
          const count = cat.id === 'ALL'
            ? MODERN_STRATEGIES_LIST.length
            : MODERN_STRATEGIES_LIST.filter(s => s.assetClass === cat.id).length;

          return (
            <button
              key={cat.id}
              onClick={() => setActiveAssetTab(cat.id as any)}
              className={`p-3.5 rounded-2xl border text-right transition flex items-center justify-between gap-3 ${
                isActive
                  ? 'bg-slate-800 border-cyan-500 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/30'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
              }`}
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                <span className={`p-2 rounded-xl bg-gradient-to-br ${cat.color} text-white shrink-0 shadow`}>
                  <Icon className="w-4 h-4" />
                </span>
                <div className="truncate">
                  <div className="text-xs font-black text-slate-100 truncate">
                    {lang === 'ar' ? cat.nameAr : cat.nameEn}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {count} {lang === 'ar' ? 'استراتيجية' : 'Strategies'}
                  </div>
                </div>
              </div>

              {isActive && <div className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Search and Secondary Filter Row */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
          <input
            type="text"
            placeholder={lang === 'ar' ? 'بحث عن استراتيجية، رمز (XAU/USD, NVDA...)...' : 'Search strategy name or symbol...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <span className="text-slate-400 font-medium flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <span>{lang === 'ar' ? 'مستوى المخاطرة:' : 'Risk Level:'}</span>
          </span>
          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 font-medium"
          >
            <option value="ALL">{lang === 'ar' ? 'جميع المستويات' : 'All Risk Levels'}</option>
            <option value="LOW">{lang === 'ar' ? 'مخاطرة منخفضة (Low)' : 'Low Risk'}</option>
            <option value="MEDIUM">{lang === 'ar' ? 'مخاطرة متوسطة (Medium)' : 'Medium Risk'}</option>
            <option value="HIGH">{lang === 'ar' ? 'مخاطرة مرتفعة (High)' : 'High Risk'}</option>
          </select>
        </div>
      </div>

      {/* Strategy Cards List */}
      <div className="space-y-4">
        {filteredStrategies.map((st) => {
          const isExpanded = expandedStrategyId === st.id;

          return (
            <div
              key={st.id}
              className={`bg-slate-900 border rounded-2xl transition overflow-hidden shadow-xl ${
                isExpanded ? 'border-cyan-500/60 ring-1 ring-cyan-500/20' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Header Header */}
              <div
                onClick={() => toggleExpand(st.id)}
                className="p-5 cursor-pointer hover:bg-slate-850/50 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-amber-400 shrink-0 shadow">
                    {st.assetClass === 'GOLD' && <Sparkles className="w-6 h-6 text-amber-400" />}
                    {st.assetClass === 'STOCKS' && <TrendingUp className="w-6 h-6 text-indigo-400" />}
                    {st.assetClass === 'CRYPTO' && <Zap className="w-6 h-6 text-purple-400" />}
                    {st.assetClass === 'FOREX' && <Globe className="w-6 h-6 text-emerald-400" />}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-black border border-amber-500/30">
                        {st.badge}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-mono">
                        {st.categoryNameAr}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                        st.riskLevel === 'LOW' ? 'bg-emerald-500/20 text-emerald-400' :
                        st.riskLevel === 'MEDIUM' ? 'bg-amber-500/20 text-amber-400' :
                        'bg-rose-500/20 text-rose-400'
                      }`}>
                        {st.riskLevel === 'LOW' ? 'مخاطرة منخفضة' : st.riskLevel === 'MEDIUM' ? 'مخاطرة متوسطة' : 'مخاطرة مرتفعة'}
                      </span>
                    </div>

                    <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
                      <span>{lang === 'ar' ? st.titleAr : st.titleEn}</span>
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 max-w-3xl">
                      {lang === 'ar' ? st.descriptionAr : st.descriptionEn}
                    </p>
                  </div>
                </div>

                {/* Performance Metrics Badges */}
                <div className="flex items-center gap-4 border-t lg:border-t-0 border-slate-800 pt-3 lg:pt-0 shrink-0 justify-between lg:justify-end">
                  <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800 font-mono text-xs">
                    <div className="text-center px-2">
                      <div className="text-[9px] text-slate-500">{lang === 'ar' ? 'نسبة النجاح' : 'Win Rate'}</div>
                      <div className="font-extrabold text-emerald-400">{st.winRate}%</div>
                    </div>
                    <div className="w-px h-6 bg-slate-800" />
                    <div className="text-center px-2">
                      <div className="text-[9px] text-slate-500">{lang === 'ar' ? 'معامل الربح' : 'Profit Factor'}</div>
                      <div className="font-extrabold text-cyan-400">{st.profitFactor}</div>
                    </div>
                    <div className="w-px h-6 bg-slate-800" />
                    <div className="text-center px-2">
                      <div className="text-[9px] text-slate-500">{lang === 'ar' ? 'مؤشر الشارب' : 'Sharpe'}</div>
                      <div className="font-extrabold text-indigo-400">{st.sharpeRatio}</div>
                    </div>
                  </div>

                  <button className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition">
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                </div>
              </div>

              {/* Active Signal Preview Strip */}
              {st.activeSignal && (
                <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-5 py-3 border-t border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 font-black border border-cyan-500/30">
                      <Zap className="w-3.5 h-3.5 animate-pulse" />
                      <span>إشارة حية من النموذج</span>
                    </span>

                    <div className="flex items-center gap-2 font-mono">
                      <span className="font-black text-slate-100">{st.activeSignal.symbol}</span>
                      <span className={`px-2 py-0.5 rounded font-black text-[10px] ${
                        st.activeSignal.direction === 'BUY' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}>
                        {st.activeSignal.direction}
                      </span>
                      <span className="text-slate-400">@ ${st.activeSignal.entryPrice}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-[11px] font-mono">
                    <span className="text-rose-400">SL: ${st.activeSignal.stopLoss}</span>
                    <span className="text-emerald-400">TP1: ${st.activeSignal.takeProfit1}</span>
                    <span className="text-cyan-400">TP2: ${st.activeSignal.takeProfit2}</span>
                    <span className="text-amber-400 font-bold">R:R 1:{st.activeSignal.rrRatio}</span>
                  </div>
                </div>
              )}

              {/* Expanded Strategy Deep-Dive Details */}
              {isExpanded && (
                <div className="p-6 bg-slate-950/90 space-y-6 animate-fadeIn border-t border-slate-800">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Column 1: Entry Rules & Indicators */}
                    <div className="space-y-4">
                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                        <h4 className="text-xs font-bold text-cyan-400 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          {lang === 'ar' ? '1. شروط وقواعد الدخول (Entry Rules):' : '1. Entry Execution Rules:'}
                        </h4>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {(lang === 'ar' ? st.entryRulesAr : st.entryRulesEn).map((rule, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{rule}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                        <h4 className="text-xs font-bold text-amber-400 flex items-center gap-2">
                          <Target className="w-4 h-4 text-amber-400" />
                          {lang === 'ar' ? '2. المؤشرات الفنية والكمية المستخدمة:' : '2. Key Indicators & Data Feeds:'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(lang === 'ar' ? st.keyIndicatorsAr : st.keyIndicatorsEn).map((ind, idx) => (
                            <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-[11px] font-mono">
                              ⚡ {ind}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Exit Rules & Target Assets */}
                    <div className="space-y-4">
                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                        <h4 className="text-xs font-bold text-rose-400 flex items-center gap-2">
                          <ShieldAlert className="w-4 h-4 text-rose-400" />
                          {lang === 'ar' ? '3. قواعد إدارة المخاطر وأهداف الخروج (Exit & SL/TP):' : '3. Exit & Risk Management:'}
                        </h4>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {(lang === 'ar' ? st.exitRulesAr : st.exitRulesEn).map((rule, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{rule}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                        <h4 className="text-xs font-bold text-indigo-400 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-indigo-400" />
                          {lang === 'ar' ? 'الأصول والرموز الموصى بها:' : 'Recommended Target Assets:'}
                        </h4>
                        <div className="flex items-center gap-2">
                          {st.recommendedSymbols.map((sym) => (
                            <button
                              key={sym}
                              onClick={() => onSelectSymbolBySymbol(sym)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-950/60 hover:bg-indigo-900/80 border border-indigo-500/40 text-indigo-300 text-xs font-mono font-bold flex items-center gap-1.5 transition"
                            >
                              <span>{sym}</span>
                              <ExternalLink className="w-3 h-3 text-indigo-400" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-slate-400 font-mono">
                      {lang === 'ar' ? 'الإطارات الزمنية المدعومة:' : 'Supported Timeframes:'}{' '}
                      <span className="text-cyan-400 font-bold">{st.timeframes.join(', ')}</span>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => {
                          if (onNavigateToBacktest) onNavigateToBacktest(st.id);
                        }}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>{lang === 'ar' ? 'اختبار الاستراتيجية باك تيست' : 'Run Backtest Engine'}</span>
                      </button>

                      <button
                        onClick={() => onSelectSymbolBySymbol(st.recommendedSymbols[0])}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition border border-slate-700"
                      >
                        <BarChart3 className="w-4 h-4 text-cyan-400" />
                        <span>{lang === 'ar' ? 'فتح الشارت المباشر' : 'Open Live Chart'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
