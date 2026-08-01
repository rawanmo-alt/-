import React, { useState, useEffect } from 'react';
import { SymbolInfo, BacktestParams, BacktestResult, AIModelType, Candle } from '../types';
import { runBacktestSimulation, AI_MODELS_LIST } from '../utils/quantEngine';
import {
  History,
  Play,
  TrendingUp,
  BarChart3,
  Award,
  RefreshCw,
  Sliders,
  DollarSign,
  Activity
} from 'lucide-react';

interface BacktesterPanelProps {
  selectedSymbol: SymbolInfo;
  lang: 'ar' | 'en';
}

export const BacktesterPanel: React.FC<BacktesterPanelProps> = ({ selectedSymbol, lang }) => {
  const [params, setParams] = useState<BacktestParams>({
    symbol: selectedSymbol.symbol,
    timeframe: '4h',
    initialCapital: 10000,
    strategy: 'AI_MultiModel_Ensemble',
    stopLossPercent: 2,
    takeProfitPercent: 6,
    modelType: 'Temporal Fusion Transformer',
    startDate: '2026-01-01',
    endDate: '2026-07-31',
  });

  const [isRunning, setIsRunning] = useState(false);
  const [backtestResult, setBacktestResult] = useState<BacktestResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRunBacktest = async () => {
    setIsRunning(true);
    setErrorMsg(null);
    try {
      // Fetch REAL historical candles for this symbol/timeframe before backtesting.
      const qs = new URLSearchParams({
        symbol: selectedSymbol.symbol,
        category: selectedSymbol.category,
        timeframe: params.timeframe,
        count: '400',
      });
      const res = await fetch(`/api/market/candles?${qs.toString()}`);
      const json = await res.json();

      if (!json.success || !Array.isArray(json.candles) || json.candles.length < 60) {
        setErrorMsg(
          json.message ||
            (lang === 'ar'
              ? 'لا تتوفر بيانات تاريخية حقيقية كافية لهذا الرمز/الفريم. تأكد من إعداد TWELVE_DATA_API_KEY.'
              : 'Not enough real historical data for this symbol/timeframe. Check TWELVE_DATA_API_KEY.')
        );
        setBacktestResult(null);
        return;
      }

      const candles: Candle[] = json.candles;
      const result = runBacktestSimulation({ ...params, symbol: selectedSymbol.symbol }, candles);
      setBacktestResult(result);
    } catch (err) {
      setErrorMsg(lang === 'ar' ? 'تعذر الاتصال بخادم البيانات.' : 'Failed to reach the data server.');
      setBacktestResult(null);
    } finally {
      setIsRunning(false);
    }
  };

  // Run once on mount / symbol change
  useEffect(() => {
    handleRunBacktest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSymbol.id]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
            <History className="w-6 h-6 text-indigo-400" />
            {lang === 'ar' ? 'منصة اختبار الاستراتيجيات والنمذجة التاريخية (Backtesting & Walk-Forward Engine)' : 'Strategy Backtesting Engine'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar'
              ? 'اختبار أداء استراتيجيات الذكاء الاصطناعي تاريخياً مع محاكاة مونتي كارلو ونسب شارف والتراجع الأقصى'
              : 'Simulate trading strategy historical performance with Sharpe ratio & Monte Carlo modeling'}
          </p>
        </div>

        <button
          onClick={handleRunBacktest}
          disabled={isRunning}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/20 hover:opacity-95 transition disabled:opacity-50 shrink-0"
        >
          {isRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
          <span>{isRunning ? (lang === 'ar' ? 'جاري المحاكاة...' : 'Running Backtest...') : (lang === 'ar' ? 'تشغيل الاختبار الآن' : 'Run Backtest Simulation')}</span>
        </button>
      </div>

      {/* Main Parameters & Results Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Parameters Sidebar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            {lang === 'ar' ? 'إعدادات الاستراتيجية:' : 'Backtest Config:'}
          </h3>

          {/* Capital */}
          <div>
            <label className="text-xs text-slate-400 block mb-1">{lang === 'ar' ? 'رأس المال الأولي ($):' : 'Initial Capital ($):'}</label>
            <input
              type="number"
              value={params.initialCapital}
              onChange={(e) => setParams({ ...params, initialCapital: Number(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono"
            />
          </div>

          {/* Strategy Select */}
          <div>
            <label className="text-xs text-slate-400 block mb-1">{lang === 'ar' ? 'الاستراتيجية:' : 'Strategy:'}</label>
            <select
              value={params.strategy}
              onChange={(e) => setParams({ ...params, strategy: e.target.value as any })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200"
            >
              <optgroup label={lang === 'ar' ? '🌟 استراتيجيات عامة' : 'General Strategies'}>
                <option value="AI_MultiModel_Ensemble">AI Multi-Model Ensemble</option>
                <option value="SMC_ICT_Breakout">SMC / ICT Order Block Strategy</option>
                <option value="Trend_Following_EMA">EMA Trend Following</option>
                <option value="RSI_Mean_Reversion">RSI Mean Reversion</option>
              </optgroup>
              <optgroup label={lang === 'ar' ? '🥇 استراتيجيات الذهب والسلع (Gold)' : 'Gold & Commodities'}>
                <option value="gold-smc-london-sweep">Gold SMC London/NY Liquidity Sweep (الذهب)</option>
                <option value="gold-dxy-real-yields">Gold DXY & Real Yields Matrix (ارتباط الذهب والدولار)</option>
                <option value="gold-volatility-channel">Gold Volatility Channel & ATR Breakout (انفجار الذهب)</option>
              </optgroup>
              <optgroup label={lang === 'ar' ? '📈 استراتيجيات الأسهم (Stocks)' : 'Stocks & Equities'}>
                <option value="stocks-dark-pool-gex">Dark Pool & Option Gamma Exposure GEX (أسهم HFT)</option>
                <option value="stocks-pead-drift">Post-Earnings Announcement Drift PEAD (أرباح الأسهم)</option>
                <option value="stocks-sector-rotation">Sector Rotation & Relative Strength Alpha (دوران القطاعات)</option>
              </optgroup>
              <optgroup label={lang === 'ar' ? '⚡ استراتيجيات الكريبتو (Crypto)' : 'Crypto Assets'}>
                <option value="crypto-onchain-whale-flow">On-Chain Whale Netflow & Exchange Outflow (حيتان الكريبتو)</option>
                <option value="crypto-funding-cascade">Perps Funding Rate & Liquidation Cascade (صيد الفاندنج)</option>
              </optgroup>
              <optgroup label={lang === 'ar' ? '💱 استراتيجيات الفوركس (Forex)' : 'Forex Currencies'}>
                <option value="forex-central-bank-carry">Central Bank Rate Differential Carry Trade (الفائدة بالفوركس)</option>
                <option value="forex-asian-judas-swing">Asian Range Sweep & ICT Judas Swing (فوركس لندن)</option>
              </optgroup>
            </select>
          </div>

          {/* AI Model Select */}
          <div>
            <label className="text-xs text-slate-400 block mb-1">{lang === 'ar' ? 'نموذج AI:' : 'AI Model Engine:'}</label>
            <select
              value={params.modelType}
              onChange={(e) => setParams({ ...params, modelType: e.target.value as any })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200"
            >
              {AI_MODELS_LIST.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-3 space-y-6">
          {!backtestResult ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
              <p className={errorMsg ? 'text-amber-400 text-sm' : 'text-slate-300 text-sm'}>
                {isRunning
                  ? (lang === 'ar' ? 'جاري جلب بيانات تاريخية حقيقية وتشغيل الاختبار...' : 'Fetching real historical data and running backtest...')
                  : errorMsg || (lang === 'ar' ? 'لم يتم تشغيل الاختبار بعد.' : 'No backtest run yet.')}
              </p>
            </div>
          ) : (
          <>
          {/* Key Metric Score Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'صافي الأرباح (Net Profit)' : 'Net Profit'}</span>
              <div className="text-xl font-black text-emerald-400 font-mono mt-1">
                +${backtestResult.netProfit.toLocaleString()} ({backtestResult.totalReturn}%)
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'نسبة الفوز (Win Rate)' : 'Win Rate'}</span>
              <div className="text-xl font-black text-indigo-300 font-mono mt-1">
                {backtestResult.winRate}%
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'معامل الربحية (Profit Factor)' : 'Profit Factor'}</span>
              <div className="text-xl font-black text-amber-400 font-mono mt-1">
                {backtestResult.profitFactor}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'مؤشر شارف (Sharpe Ratio)' : 'Sharpe Ratio'}</span>
              <div className="text-xl font-black text-cyan-400 font-mono mt-1">
                {backtestResult.sharpeRatio}
              </div>
            </div>
          </div>

          {/* Equity Curve SVG Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              {lang === 'ar' ? 'منحنى نمو رأس المال (Equity Curve Chart)' : 'Capital Equity Growth Curve'}
            </h3>

            <div className="relative h-48 w-full bg-slate-950 rounded-xl p-3 border border-slate-800/80">
              <svg viewBox="0 0 600 160" className="w-full h-full">
                {/* Baseline */}
                <line x1="0" y1="120" x2="600" y2="120" stroke="#334155" strokeDasharray="3 3" />

                <path
                  d={backtestResult.equityCurve
                    .map((pt, idx) => {
                      const x = (idx / (backtestResult.equityCurve.length - 1)) * 600;
                      const maxEq = params.initialCapital * 1.5;
                      const minEq = params.initialCapital * 0.9;
                      const y = 140 - ((pt.equity - minEq) / (maxEq - minEq)) * 120;
                      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>

          {/* Trades Log Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-slate-200">
              {lang === 'ar' ? 'سجل الصفقات المنجزة:' : 'Executed Trades Log:'}
            </h3>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800 pb-2 font-semibold">
                    <th className="pb-2">ID</th>
                    <th className="pb-2">Type</th>
                    <th className="pb-2">Entry</th>
                    <th className="pb-2">Exit</th>
                    <th className="pb-2">PnL ($)</th>
                    <th className="pb-2">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {backtestResult.tradesHistory.slice(0, 8).map((t) => (
                    <tr key={t.id} className="hover:bg-slate-800/40">
                      <td className="py-2.5 text-slate-400">{t.id}</td>
                      <td className={`py-2.5 font-bold ${t.type === 'BUY' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t.type}
                      </td>
                      <td className="py-2.5 text-slate-200">${t.entryPrice}</td>
                      <td className="py-2.5 text-slate-200">${t.exitPrice}</td>
                      <td className={`py-2.5 font-bold ${t.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t.pnl >= 0 ? '+' : ''}${t.pnl}
                      </td>
                      <td className="py-2.5 text-slate-400">{t.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </>
          )}
        </div>
      </div>
    </div>
  );
};
