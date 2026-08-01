import React, { useState } from 'react';
import { SymbolInfo, ForecastBreakdown, AIModelType, TimeFrame } from '../types';
import { AI_MODELS_LIST } from '../utils/quantEngine';
import {
  BrainCircuit,
  Sparkles,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Target,
  CheckCircle2,
  Cpu,
  RefreshCw,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  HelpCircle,
  FileText
} from 'lucide-react';

interface AISignalsPanelProps {
  selectedSymbol: SymbolInfo;
  forecast: ForecastBreakdown;
  timeframe: TimeFrame;
  onSelectModel: (model: AIModelType) => void;
  lang: 'ar' | 'en';
}

export const AISignalsPanel: React.FC<AISignalsPanelProps> = ({
  selectedSymbol,
  forecast,
  timeframe,
  onSelectModel,
  lang,
}) => {
  const [loadingGemini, setLoadingGemini] = useState(false);
  const [geminiDeepAnalysis, setGeminiDeepAnalysis] = useState<string | null>(null);

  const fetchGeminiDeepAnalysis = async () => {
    setLoadingGemini(true);
    try {
      const res = await fetch('/api/ai/analyze-symbol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symbol: selectedSymbol.symbol,
          category: selectedSymbol.category,
          currentPrice: selectedSymbol.price,
          timeframe,
          language: lang,
        }),
      });
      const data = await res.json();
      setGeminiDeepAnalysis(data.analysis || 'لا توجد بيانات تحليلية متاحة حالياً.');
    } catch (e) {
      console.error(e);
      setGeminiDeepAnalysis('تعذر الاتصال بـ Gemini AI. يرجى المحاولة لاحقاً.');
    } finally {
      setLoadingGemini(false);
    }
  };

  const isBullish = forecast.expectedDirection === 'BULLISH';

  return (
    <div className="space-y-6">
      {/* Top Banner & Active Best Model Info */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                <BrainCircuit className="w-6 h-6" />
              </span>
              <div>
                <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
                  {lang === 'ar' ? 'مركز إشارات وتنبؤات الذكاء الاصطناعي (Quant Matrix)' : 'AI Signal & Prediction Hub'}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'تحليل تجميعي لحظي باستخدام 10 نماذج تعلم عميق وتعلم آلي متقدمة'
                    : 'Real-time ensemble forecast powered by 10 independent AI models'}
                </p>
              </div>
            </div>
          </div>

          {/* Target Symbol & Main Signal Gauge */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
            <div className="text-right">
              <div className="text-xs text-slate-400 font-medium">
                {lang === 'ar' ? 'الرمز المحدد:' : 'Target Asset:'}
              </div>
              <div className="text-lg font-extrabold text-slate-100 font-mono">
                {selectedSymbol.symbol}
              </div>
            </div>

            <div className="h-8 w-px bg-slate-800"></div>

            <div className="flex items-center gap-2">
              <div
                className={`px-4 py-2 rounded-xl text-center border font-black text-sm flex items-center gap-1.5 ${
                  isBullish
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/10'
                    : 'bg-rose-500/20 border-rose-500/40 text-rose-400 shadow-lg shadow-rose-500/10'
                }`}
              >
                {isBullish ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                <span>{forecast.expectedDirection}</span>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">{lang === 'ar' ? 'نسبة الثقة:' : 'Confidence:'}</div>
                <div className="text-sm font-extrabold text-slate-100 font-mono">
                  {forecast.confidenceScore}%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 10 AI Models Selectable Pills */}
        <div className="mt-6 pt-4 border-t border-slate-800/80">
          <label className="text-xs font-bold text-slate-300 block mb-2.5 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-cyan-400" />
            {lang === 'ar' ? 'اختر نموذج الذكاء الاصطناعي الأساسي (أو AutoML تلقائي):' : 'Select Primary AI Model:'}
          </label>
          <div className="flex flex-wrap gap-2">
            {AI_MODELS_LIST.map((model) => {
              const isSelected = forecast.activeBestModel === model;
              return (
                <button
                  key={model}
                  onClick={() => onSelectModel(model)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-indigo-400 shadow-md shadow-indigo-500/20'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {isSelected && <Sparkles className="w-3 h-3 text-cyan-300 animate-pulse" />}
                  <span>{model}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Grid: Forecast Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Entry Level */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{lang === 'ar' ? 'أفضل نقطة دخول (Optimal Entry)' : 'Optimal Entry'}</span>
            <Target className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-indigo-300 font-mono">
            ${forecast.optimalEntry}
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === 'ar' ? 'منطقة صانع السوق المحسوبة' : 'Smart Money Entry Zone'}
          </p>
        </div>

        {/* Stop Loss Level */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{lang === 'ar' ? 'أفضل وقف خسارة (Stop Loss)' : 'Stop Loss'}</span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-rose-400 font-mono">
            ${forecast.stopLoss}
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === 'ar' ? 'أعلى/أدنى سيولة سابقة (Liquidity Pool)' : 'Invalidation Level'}
          </p>
        </div>

        {/* Targets TP1, TP2, TP3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1 col-span-1 md:col-span-2">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>{lang === 'ar' ? 'الأهداف السعرية المتوقعة (Take Profit Targets)' : 'Take Profit Targets'}</span>
            <span className="text-emerald-400 font-bold font-mono">R:R = 1 : {forecast.riskRewardRatio}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">TP1</span>
              <span className="text-sm font-extrabold text-emerald-400">${forecast.takeProfit1}</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">TP2</span>
              <span className="text-sm font-extrabold text-emerald-400">${forecast.takeProfit2}</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-950 border border-emerald-500/40 bg-emerald-950/20">
              <span className="text-[10px] text-emerald-400 block font-bold">TP3 (رئيسي)</span>
              <span className="text-sm font-black text-emerald-300">${forecast.takeProfit3}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rationale & Influencing Factors Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rationale Box */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              {lang === 'ar' ? 'سبب اتخاذ القرار والعوامل المؤثرة' : 'Decision Rationale & Factors'}
            </h3>
            <span className="text-xs text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 font-mono">
              Duration: {forecast.forecastDuration}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
            {lang === 'ar' ? forecast.decisionRationaleAr : forecast.decisionRationale}
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-300 mb-2">
              {lang === 'ar' ? 'أبرز العوامل المؤثرة على الصفقة:' : 'Key Driving Factors:'}
            </h4>
            <div className="space-y-2">
              {(lang === 'ar' ? forecast.influencingFactorsAr : forecast.influencingFactors).map((factor, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{factor}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gemini Deep Analysis Button */}
          <div className="pt-2">
            <button
              onClick={fetchGeminiDeepAnalysis}
              disabled={loadingGemini}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 hover:opacity-95 transition disabled:opacity-50"
            >
              {loadingGemini ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{lang === 'ar' ? 'جاري إنشاء تحليل عميق عبر Gemini AI...' : 'Generating Deep Gemini AI Report...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>{lang === 'ar' ? 'توليد تقرير استثماري عميق بالذكاء الاصطناعي (Gemini 3.6 Flash)' : 'Generate Institutional Gemini AI Report'}</span>
                </>
              )}
            </button>
          </div>

          {geminiDeepAnalysis && (
            <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 text-xs text-slate-200 leading-relaxed font-mono whitespace-pre-wrap">
              {geminiDeepAnalysis}
            </div>
          )}
        </div>

        {/* Individual 10 Models Breakdown Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            {lang === 'ar' ? 'توقع الـ 10 نماذج تفصيلياً' : '10 AI Models Breakdown'}
          </h3>

          <div className="space-y-2 max-h-[380px] overflow-y-auto no-scrollbar pr-1">
            {forecast.models.map((m, idx) => {
              const isUp = m.direction === 'BULLISH';
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs hover:border-slate-700 transition"
                >
                  <div>
                    <div className="font-bold text-slate-200">{m.modelName}</div>
                    <div className="text-[10px] text-slate-500">Acc History: {m.accuracyHistory}%</div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`font-black text-[11px] px-2 py-0.5 rounded ${
                        isUp ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                      }`}
                    >
                      {m.direction}
                    </span>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">${m.targetPrice}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
