import React, { useState, useMemo } from 'react';
import {
  SymbolInfo,
  TimeFrame,
  Candle,
  ForecastBreakdown
} from '../types';
import { calculateIndicators } from '../utils/technicalAnalysis';
import {
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize2,
  TrendingUp,
  Sparkles,
  Sliders,
  PenTool,
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react';

interface TradingChartProps {
  symbol: SymbolInfo;
  candles: Candle[];
  forecast: ForecastBreakdown;
  timeframe: TimeFrame;
  onTimeframeChange: (tf: TimeFrame) => void;
  lang: 'ar' | 'en';
}

export const TradingChart: React.FC<TradingChartProps> = ({
  symbol,
  candles,
  forecast,
  timeframe,
  onTimeframeChange,
  lang,
}) => {
  const [showEMA, setShowEMA] = useState(true);
  const [showBB, setShowBB] = useState(false);
  const [showOrderBlocks, setShowOrderBlocks] = useState(true);
  const [showFVG, setShowFVG] = useState(true);
  const [showRSI, setShowRSI] = useState(true);
  const [showMACD, setShowMACD] = useState(false);
  const [showAITargets, setShowAITargets] = useState(true);
  const [activeDrawingTool, setActiveDrawingTool] = useState<'none' | 'fib' | 'trend' | 'sr'>('sr');

  const [zoomLevel, setZoomLevel] = useState(1); // 1 = normal, 1.5 = zoomed in

  const timeframes: TimeFrame[] = ['1m', '5m', '15m', '1h', '4h', '1d', '1w'];

  // Compute Technical Indicators
  const indicators = useMemo(() => calculateIndicators(candles), [candles]);

  // Display subset based on zoom
  const visibleCandles = useMemo(() => {
    const count = Math.max(25, Math.floor(candles.length / zoomLevel));
    return candles.slice(-count);
  }, [candles, zoomLevel]);

  // Chart Dimensions
  const chartHeight = 420;
  const chartWidth = 900;
  const padding = { top: 30, right: 70, bottom: 30, left: 20 };

  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = chartHeight - padding.top - padding.bottom;

  // Min / Max Prices for Y-axis scaling
  const { minPrice, maxPrice } = useMemo(() => {
    if (!visibleCandles.length) return { minPrice: 0, maxPrice: 100 };
    let min = Math.min(...visibleCandles.map((c) => c.low));
    let max = Math.max(...visibleCandles.map((c) => c.high));

    if (showAITargets) {
      min = Math.min(min, forecast.stopLoss, forecast.takeProfit1, forecast.takeProfit3);
      max = Math.max(max, forecast.stopLoss, forecast.takeProfit1, forecast.takeProfit3);
    }

    const margin = (max - min) * 0.05 || 1;
    return { minPrice: min - margin, maxPrice: max + margin };
  }, [visibleCandles, showAITargets, forecast]);

  const priceToY = (price: number) => {
    if (maxPrice === minPrice) return chartHeight / 2;
    return padding.top + (1 - (price - minPrice) / (maxPrice - minPrice)) * usableHeight;
  };

  const candleWidth = Math.max(3, (usableWidth / visibleCandles.length) * 0.7);
  const candleStep = usableWidth / visibleCandles.length;

  const lastCandle = visibleCandles[visibleCandles.length - 1] || symbol;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col gap-4">
      {/* Top Header Controls: Symbol Info, Timeframes, Indicators, Zoom */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3">
        {/* Symbol Title & Price */}
        <div className="flex items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-100">{symbol.symbol}</h2>
              <span className="text-xs text-slate-400 font-mono">({symbol.name})</span>
              <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase border border-indigo-500/30">
                {symbol.category}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono mt-0.5">
              <span className="text-xl font-extrabold text-slate-100">
                ${symbol.price.toLocaleString(undefined, { minimumFractionDigits: symbol.price < 10 ? 4 : 2 })}
              </span>
              <span
                className={`font-semibold ${
                  symbol.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {symbol.change24h >= 0 ? '+' : ''}
                {symbol.change24h}%
              </span>
              <span className="text-slate-500 hidden sm:inline">
                H: ${symbol.high24h} | L: ${symbol.low24h}
              </span>
            </div>
          </div>
        </div>

        {/* Timeframe Bar */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => onTimeframeChange(tf)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition ${
                timeframe === tf
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Indicator Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowEMA(!showEMA)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition ${
              showEMA
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
            }`}
          >
            EMA 20/50/200
          </button>
          <button
            onClick={() => setShowOrderBlocks(!showOrderBlocks)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition ${
              showOrderBlocks
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
            }`}
          >
            SMC Order Blocks
          </button>
          <button
            onClick={() => setShowFVG(!showFVG)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition ${
              showFVG
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
            }`}
          >
            FVG Gaps
          </button>
          <button
            onClick={() => setShowAITargets(!showAITargets)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition flex items-center gap-1 ${
              showAITargets
                ? 'bg-violet-500/20 border-violet-500/50 text-violet-300'
                : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
            }`}
          >
            <Sparkles className="w-3 h-3 text-violet-400" />
            {lang === 'ar' ? 'أهداف AI (SL/TP)' : 'AI Targets'}
          </button>

          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setZoomLevel((z) => Math.min(z + 0.3, 3))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoomLevel((z) => Math.max(z - 0.3, 0.7))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1 hover:bg-slate-800 rounded text-slate-300"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main SVG Candlestick Canvas Chart */}
      <div className="relative w-full overflow-hidden bg-slate-950 rounded-xl border border-slate-800/80 p-2">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-[400px] select-none"
        >
          {/* Background Grid Lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const y = padding.top + pct * usableHeight;
            const price = maxPrice - pct * (maxPrice - minPrice);
            return (
              <g key={idx}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={chartWidth - padding.right}
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray="3 3"
                />
                <text
                  x={chartWidth - padding.right + 8}
                  y={y + 4}
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  ${price.toLocaleString(undefined, { maximumFractionDigits: symbol.price < 10 ? 4 : 2 })}
                </text>
              </g>
            );
          })}

          {/* FVG Highlight Rectangles */}
          {showFVG &&
            indicators.fvg.map((f, i) => {
              const yTop = priceToY(f.top);
              const yBottom = priceToY(f.bottom);
              const h = Math.abs(yBottom - yTop);
              return (
                <rect
                  key={`fvg-${i}`}
                  x={padding.left + 50}
                  y={Math.min(yTop, yBottom)}
                  width={usableWidth - 60}
                  height={Math.max(4, h)}
                  fill={f.type === 'BULLISH' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(239, 68, 68, 0.12)'}
                  stroke={f.type === 'BULLISH' ? 'rgba(245, 158, 11, 0.4)' : 'rgba(239, 68, 68, 0.4)'}
                  strokeDasharray="2 2"
                />
              );
            })}

          {/* Order Blocks Rectangles */}
          {showOrderBlocks &&
            indicators.orderBlocks.map((ob, i) => {
              const yHigh = priceToY(ob.high);
              const yLow = priceToY(ob.low);
              const h = Math.abs(yLow - yHigh);
              return (
                <g key={`ob-${i}`}>
                  <rect
                    x={padding.left + 100}
                    y={yHigh}
                    width={usableWidth - 110}
                    height={Math.max(6, h)}
                    fill={ob.type === 'BULLISH' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)'}
                    stroke={ob.type === 'BULLISH' ? '#10b981' : '#f43f5e'}
                    strokeWidth="1"
                  />
                  <text
                    x={padding.left + 108}
                    y={yHigh + 10}
                    fill={ob.type === 'BULLISH' ? '#34d399' : '#fb7185'}
                    fontSize="9"
                    fontWeight="bold"
                  >
                    {ob.type === 'BULLISH' ? 'Bullish OB (SMC)' : 'Bearish OB (SMC)'}
                  </text>
                </g>
              );
            })}

          {/* EMA Lines */}
          {showEMA && (
            <>
              {/* EMA 20 */}
              <path
                d={visibleCandles
                  .map((_, idx) => {
                    const globalIdx = candles.length - visibleCandles.length + idx;
                    const x = padding.left + idx * candleStep + candleStep / 2;
                    const y = priceToY(indicators.ema20[globalIdx] || visibleCandles[idx].close);
                    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              {/* EMA 50 */}
              <path
                d={visibleCandles
                  .map((_, idx) => {
                    const globalIdx = candles.length - visibleCandles.length + idx;
                    const x = padding.left + idx * candleStep + candleStep / 2;
                    const y = priceToY(indicators.ema50[globalIdx] || visibleCandles[idx].close);
                    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="#a855f7"
                strokeWidth="1.5"
              />
            </>
          )}

          {/* Candlesticks */}
          {visibleCandles.map((c, i) => {
            const x = padding.left + i * candleStep + candleStep / 2;
            const yOpen = priceToY(c.open);
            const yClose = priceToY(c.close);
            const yHigh = priceToY(c.high);
            const yLow = priceToY(c.low);

            const isGreen = c.close >= c.open;
            const bodyY = Math.min(yOpen, yClose);
            const bodyHeight = Math.max(1.5, Math.abs(yClose - yOpen));

            return (
              <g key={i} className="cursor-pointer hover:opacity-80">
                {/* Wick */}
                <line
                  x1={x}
                  y1={yHigh}
                  x2={x}
                  y2={yLow}
                  stroke={isGreen ? '#10b981' : '#f43f5e'}
                  strokeWidth="1"
                />
                {/* Body */}
                <rect
                  x={x - candleWidth / 2}
                  y={bodyY}
                  width={candleWidth}
                  height={bodyHeight}
                  fill={isGreen ? '#10b981' : '#f43f5e'}
                  rx="1"
                />
              </g>
            );
          })}

          {/* AI Stop Loss & Take Profit Target Overlay Bands */}
          {showAITargets && (
            <g>
              {/* Entry Price */}
              <line
                x1={padding.left}
                y1={priceToY(forecast.optimalEntry)}
                x2={chartWidth - padding.right}
                y2={priceToY(forecast.optimalEntry)}
                stroke="#6366f1"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <rect
                x={chartWidth - padding.right + 2}
                y={priceToY(forecast.optimalEntry) - 8}
                width="62"
                height="16"
                fill="#6366f1"
                rx="3"
              />
              <text
                x={chartWidth - padding.right + 6}
                y={priceToY(forecast.optimalEntry) + 4}
                fill="#ffffff"
                fontSize="9"
                fontWeight="bold"
              >
                Entry ${forecast.optimalEntry}
              </text>

              {/* Stop Loss Zone */}
              <line
                x1={padding.left}
                y1={priceToY(forecast.stopLoss)}
                x2={chartWidth - padding.right}
                y2={priceToY(forecast.stopLoss)}
                stroke="#ef4444"
                strokeWidth="1.5"
              />
              <rect
                x={chartWidth - padding.right + 2}
                y={priceToY(forecast.stopLoss) - 8}
                width="62"
                height="16"
                fill="#ef4444"
                rx="3"
              />
              <text
                x={chartWidth - padding.right + 6}
                y={priceToY(forecast.stopLoss) + 4}
                fill="#ffffff"
                fontSize="9"
                fontWeight="bold"
              >
                SL ${forecast.stopLoss}
              </text>

              {/* Take Profit 1 */}
              <line
                x1={padding.left}
                y1={priceToY(forecast.takeProfit1)}
                x2={chartWidth - padding.right}
                y2={priceToY(forecast.takeProfit1)}
                stroke="#10b981"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text
                x={chartWidth - padding.right + 6}
                y={priceToY(forecast.takeProfit1) + 4}
                fill="#10b981"
                fontSize="9"
                fontWeight="bold"
              >
                TP1 ${forecast.takeProfit1}
              </text>

              {/* Take Profit 3 */}
              <line
                x1={padding.left}
                y1={priceToY(forecast.takeProfit3)}
                x2={chartWidth - padding.right}
                y2={priceToY(forecast.takeProfit3)}
                stroke="#34d399"
                strokeWidth="2"
              />
              <rect
                x={chartWidth - padding.right + 2}
                y={priceToY(forecast.takeProfit3) - 8}
                width="62"
                height="16"
                fill="#10b981"
                rx="3"
              />
              <text
                x={chartWidth - padding.right + 6}
                y={priceToY(forecast.takeProfit3) + 4}
                fill="#ffffff"
                fontSize="9"
                fontWeight="bold"
              >
                TP3 ${forecast.takeProfit3}
              </text>
            </g>
          )}
        </svg>

        {/* AI Prediction Quick Overlay Card */}
        <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-800 p-3 rounded-xl backdrop-blur max-w-xs shadow-xl hidden md:block">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              {lang === 'ar' ? 'توقع النموذج (AutoML):' : 'AutoML Signal:'}
            </span>
            <span
              className={`text-xs font-black px-2 py-0.5 rounded ${
                forecast.expectedDirection === 'BULLISH'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              }`}
            >
              {forecast.expectedDirection} ({forecast.confidenceScore}%)
            </span>
          </div>
          <div className="text-xs text-slate-300 font-mono flex items-center justify-between mt-2 pt-2 border-t border-slate-800">
            <div>
              <span className="text-slate-500 block text-[10px]">{lang === 'ar' ? 'نسبة النجاح:' : 'Win Prob:'}</span>
              <span className="text-emerald-400 font-bold">{forecast.winProbability}%</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">{lang === 'ar' ? 'المخاطرة/العائد:' : 'R:R:'}</span>
              <span className="text-indigo-300 font-bold">1 : {forecast.riskRewardRatio}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">{lang === 'ar' ? 'الهدف الثالث:' : 'TP3:'}</span>
              <span className="text-emerald-400 font-bold">${forecast.takeProfit3}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subchart: RSI Sub-panel */}
      {showRSI && (
        <div className="bg-slate-950 rounded-xl p-2 border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1 px-2">
            <span className="font-semibold text-slate-300">RSI (14 Period Oscillator)</span>
            <span className="font-mono text-indigo-400 font-bold">
              {indicators.rsi[indicators.rsi.length - 1] || 52}
            </span>
          </div>
          <div className="relative h-16 w-full">
            <svg viewBox={`0 0 ${chartWidth} 60`} className="w-full h-full">
              {/* Overbought / Oversold Guidelines */}
              <line x1="0" y1="18" x2={chartWidth} y2="18" stroke="#f43f5e" strokeDasharray="2 2" strokeWidth="0.8" />
              <line x1="0" y1="42" x2={chartWidth} y2="42" stroke="#10b981" strokeDasharray="2 2" strokeWidth="0.8" />

              <path
                d={visibleCandles
                  .map((_, idx) => {
                    const globalIdx = candles.length - visibleCandles.length + idx;
                    const val = indicators.rsi[globalIdx] || 50;
                    const x = padding.left + idx * candleStep + candleStep / 2;
                    const y = 60 - (val / 100) * 60;
                    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="#818cf8"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
