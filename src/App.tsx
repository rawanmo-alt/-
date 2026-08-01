import React, { useState, useEffect, useMemo } from 'react';
import { SymbolInfo, MarketCategory, TimeFrame, AIModelType, Candle } from './types';
import { INITIAL_SYMBOLS } from './data/mockMarketData';
import { generateForecastForSymbol } from './utils/quantEngine';

import { Header } from './components/Header';
import { Sidebar, NavTab } from './components/Sidebar';
import { TradingChart } from './components/TradingChart';
import { AISignalsPanel } from './components/AISignalsPanel';
import { AIScannerPanel } from './components/AIScannerPanel';
import { NewsSentimentPanel } from './components/NewsSentimentPanel';
import { AIAssistantPanel } from './components/AIAssistantPanel';
import { RiskCalculatorPanel } from './components/RiskCalculatorPanel';
import { BacktesterPanel } from './components/BacktesterPanel';
import { WatchlistPortfolioPanel } from './components/WatchlistPortfolioPanel';
import { AlertsPanel } from './components/AlertsPanel';
import { AdminPanel } from './components/AdminPanel';
import { MT5Panel } from './components/MT5Panel';
import { SettingsPanel } from './components/SettingsPanel';
import { StrategiesHubPanel } from './components/StrategiesHubPanel';
import { EconomicCalendarModal } from './components/EconomicCalendarModal';

import {
  BrainCircuit,
  CandlestickChart,
  ScanEye,
  TrendingUp,
  ShieldAlert,
  Sparkles,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react';

function DataStatusCard({ loading, error, lang }: { loading: boolean; error: string | null; lang: 'ar' | 'en' }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
      {loading ? (
        <p className="text-slate-300 text-sm">
          {lang === 'ar' ? 'جاري تحميل بيانات حقيقية من مصدر البيانات...' : 'Loading real market data...'}
        </p>
      ) : (
        <p className="text-amber-400 text-sm">
          {error || (lang === 'ar' ? 'لا تتوفر بيانات كافية بعد.' : 'Not enough data yet.')}
        </p>
      )}
      {!loading && (
        <p className="text-slate-500 text-xs mt-2">
          {lang === 'ar'
            ? 'تأكد من إعداد TWELVE_DATA_API_KEY في ملف .env لهذا الرمز.'
            : 'Make sure TWELVE_DATA_API_KEY is configured in .env for this symbol.'}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [symbols, setSymbols] = useState<SymbolInfo[]>(INITIAL_SYMBOLS);
  const [selectedSymbol, setSelectedSymbol] = useState<SymbolInfo>(INITIAL_SYMBOLS[0]);
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [activeCategory, setActiveCategory] = useState<MarketCategory | 'all'>('all');
  const [timeframe, setTimeframe] = useState<TimeFrame>('4h');
  const [selectedModel, setSelectedModel] = useState<AIModelType>('Temporal Fusion Transformer');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Map to hold stable historical candles for each symbol
  const [candlesMap, setCandlesMap] = useState<Record<string, Candle[]>>({});

  // Sync with live market prices from API endpoint
  const fetchLivePricesFromApi = async () => {
    try {
      const res = await fetch('/api/market/live-prices');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && json.data) {
        const liveData = json.data;
        setSymbols((prevSymbols) =>
          prevSymbols.map((sym) => {
            const liveInfo = liveData[sym.symbol];
            if (!liveInfo) return sym;
            const price = parseFloat(liveInfo.price.toFixed(sym.price < 10 ? 4 : 2));
            const change24h = parseFloat(liveInfo.change24h.toFixed(2));
            const change24hAmount = parseFloat(((price * change24h) / 100).toFixed(sym.price < 10 ? 4 : 2));
            return {
              ...sym,
              price,
              change24h,
              change24hAmount,
              high24h: liveInfo.high24h || sym.high24h,
              low24h: liveInfo.low24h || sym.low24h,
              volume24h: liveInfo.volume24h || sym.volume24h,
            };
          })
        );
      }
    } catch (err) {
      console.warn('Failed to fetch live prices:', err);
    }
  };

  // Initial fetch and 5-second polling for true live market prices
  useEffect(() => {
    fetchLivePricesFromApi();
    const liveInterval = setInterval(fetchLivePricesFromApi, 5000);
    return () => clearInterval(liveInterval);
  }, []);

  // Update selected symbol object when live price moves
  const currentSymbolObj = useMemo(() => {
    return symbols.find((s) => s.id === selectedSymbol.id) || selectedSymbol;
  }, [symbols, selectedSymbol]);

  const [candlesError, setCandlesError] = useState<string | null>(null);
  const [candlesLoading, setCandlesLoading] = useState(false);

  // Fetch REAL historical candles from the server (Binance for crypto, Twelve Data for everything else).
  // No more client-side random candle generation.
  useEffect(() => {
    let cancelled = false;
    const symId = currentSymbolObj.id;

    async function loadCandles() {
      setCandlesLoading(true);
      setCandlesError(null);
      try {
        const params = new URLSearchParams({
          symbol: currentSymbolObj.symbol,
          category: currentSymbolObj.category,
          timeframe,
          count: '200',
        });
        const res = await fetch(`/api/market/candles?${params.toString()}`);
        const json = await res.json();
        if (cancelled) return;

        if (json.success && Array.isArray(json.candles) && json.candles.length > 0) {
          setCandlesMap((prev) => ({ ...prev, [symId]: json.candles }));
        } else {
          setCandlesError(json.message || 'تعذر جلب بيانات تاريخية حقيقية لهذا الرمز.');
        }
      } catch (err) {
        if (!cancelled) setCandlesError('فشل الاتصال بخادم البيانات.');
      } finally {
        if (!cancelled) setCandlesLoading(false);
      }
    }

    loadCandles();
    // Refresh candles periodically to keep the last candle current
    const interval = setInterval(loadCandles, 60000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [currentSymbolObj.id, currentSymbolObj.symbol, currentSymbolObj.category, timeframe]);

  const candles = candlesMap[currentSymbolObj.id] || [];

  // Generate forecast from REAL candle data — only once we actually have candles.
  const forecast = useMemo(() => {
    if (candles.length < 20) return null;
    try {
      return generateForecastForSymbol(currentSymbolObj, timeframe, candles, selectedModel);
    } catch {
      return null;
    }
  }, [currentSymbolObj.id, candles, timeframe, selectedModel]);

  const handleSelectSymbolBySymbolStr = (symStr: string) => {
    const found = symbols.find((s) => s.symbol.toLowerCase() === symStr.toLowerCase());
    if (found) setSelectedSymbol(found);
    setActiveTab('chart');
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-600 selection:text-white flex flex-col"
    >
      {/* Top Main Navigation Header */}
      <Header
        symbols={symbols}
        selectedSymbol={currentSymbolObj}
        onSelectSymbol={setSelectedSymbol}
        lang={lang}
        onToggleLang={() => setLang(lang === 'ar' ? 'en' : 'ar')}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenEconomicCalendar={() => setIsCalendarOpen(true)}
        subscriptionPlan="ENTERPRISE AI"
      />

      {/* Main Content Layout with Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} lang={lang} />

        {/* Main Workspace Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6 no-scrollbar max-w-[1920px] mx-auto w-full">
          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Dashboard Hero Banner */}
              <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest">
                    <Sparkles className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'نظام التحليل الفني والكمي بالذكاء الاصطناعي' : 'Institutional Quant AI Trading Hub'}</span>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-black text-slate-100">
                    {lang === 'ar' ? 'تنبؤات الأسعار وإشارات التداول الذكية' : 'AI Price Forecasting & Market Signals'}
                  </h1>
                  <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
                    {lang === 'ar'
                      ? 'منصة عالمية متكاملة تعتمد على 10 نماذج تعلم عميق (LSTM, TFT, XGBoost) ومفاهيم Smart Money Concepts لتقديم أدق تحليلات الأسواق المالية.'
                      : 'Comprehensive multi-asset forecasting engine utilizing 10 deep learning models & Smart Money Concepts.'}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveTab('signals')}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/20 hover:opacity-95 transition"
                  >
                    <BrainCircuit className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'استعراض إشارات AI التفصيلية' : 'View AI Signals Hub'}</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('chart')}
                    className="px-5 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 hover:bg-slate-700 transition"
                  >
                    <CandlestickChart className="w-4 h-4 text-cyan-400" />
                    <span>{lang === 'ar' ? 'الرسم البياني' : 'Interactive Chart'}</span>
                  </button>
                </div>
              </div>

              {/* Main Trading Chart Section */}
              {forecast ? (
                <TradingChart
                  symbol={currentSymbolObj}
                  candles={candles}
                  forecast={forecast}
                  timeframe={timeframe}
                  onTimeframeChange={setTimeframe}
                  lang={lang}
                />
              ) : (
                <DataStatusCard loading={candlesLoading} error={candlesError} lang={lang} />
              )}

              {/* AI Signals & Scanner Preview Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {forecast && (
                  <AISignalsPanel
                    selectedSymbol={currentSymbolObj}
                    forecast={forecast}
                    timeframe={timeframe}
                    onSelectModel={setSelectedModel}
                    lang={lang}
                  />
                )}

                <AIScannerPanel
                  onSelectSymbolBySymbol={handleSelectSymbolBySymbolStr}
                  lang={lang}
                />
              </div>
            </div>
          )}

          {/* STRATEGIES HUB TAB */}
          {activeTab === 'strategies' && (
            <StrategiesHubPanel
              onSelectSymbolBySymbol={(symStr) => {
                handleSelectSymbolBySymbolStr(symStr);
                setActiveTab('chart');
              }}
              onNavigateToBacktest={(stId) => {
                setActiveTab('backtest');
              }}
              lang={lang}
            />
          )}

          {/* SETTINGS & DATA SOURCES TAB */}
          {activeTab === 'settings' && <SettingsPanel lang={lang} />}

          {/* METATRADER 5 INTEGRATION TAB */}
          {activeTab === 'mt5' && <MT5Panel lang={lang} />}

          {/* CHART TAB */}
          {activeTab === 'chart' && (
            forecast ? (
              <TradingChart
                symbol={currentSymbolObj}
                candles={candles}
                forecast={forecast}
                timeframe={timeframe}
                onTimeframeChange={setTimeframe}
                lang={lang}
              />
            ) : (
              <DataStatusCard loading={candlesLoading} error={candlesError} lang={lang} />
            )
          )}

          {/* AI SIGNALS TAB */}
          {activeTab === 'signals' && (
            forecast ? (
              <AISignalsPanel
                selectedSymbol={currentSymbolObj}
                forecast={forecast}
                timeframe={timeframe}
                onSelectModel={setSelectedModel}
                lang={lang}
              />
            ) : (
              <DataStatusCard loading={candlesLoading} error={candlesError} lang={lang} />
            )
          )}

          {/* AI SCANNER TAB */}
          {activeTab === 'scanner' && (
            <AIScannerPanel
              onSelectSymbolBySymbol={handleSelectSymbolBySymbolStr}
              lang={lang}
            />
          )}

          {/* NEWS & SENTIMENT TAB */}
          {activeTab === 'news' && <NewsSentimentPanel lang={lang} />}

          {/* AI ASSISTANT COPILOT TAB */}
          {activeTab === 'assistant' && (
            <AIAssistantPanel selectedSymbol={currentSymbolObj} lang={lang} />
          )}

          {/* RISK CALCULATOR TAB */}
          {activeTab === 'risk' && (
            forecast ? (
              <RiskCalculatorPanel
                selectedSymbol={currentSymbolObj}
                forecast={forecast}
                lang={lang}
              />
            ) : (
              <DataStatusCard loading={candlesLoading} error={candlesError} lang={lang} />
            )
          )}

          {/* BACKTESTING TAB */}
          {activeTab === 'backtest' && (
            <BacktesterPanel selectedSymbol={currentSymbolObj} lang={lang} />
          )}

          {/* WATCHLIST & PORTFOLIO TAB */}
          {activeTab === 'portfolio' && (
            <WatchlistPortfolioPanel
              symbols={symbols}
              selectedSymbol={currentSymbolObj}
              onSelectSymbol={setSelectedSymbol}
              lang={lang}
            />
          )}

          {/* ALERTS TAB */}
          {activeTab === 'alerts' && (
            <AlertsPanel symbols={symbols} lang={lang} />
          )}

          {/* ADMIN & SYSTEM TAB */}
          {activeTab === 'admin' && <AdminPanel lang={lang} />}
        </main>
      </div>

      {/* Economic Calendar Modal */}
      <EconomicCalendarModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        lang={lang}
      />
    </div>
  );
}
