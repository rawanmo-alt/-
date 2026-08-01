import {
  SymbolInfo,
  ForecastBreakdown,
  AIModelType,
  ModelPrediction,
  TimeFrame,
  PositionRiskCalc,
  BacktestParams,
  BacktestResult,
  Candle,
} from '../types';
import { calculateIndicators, IndicatorData } from './technicalAnalysis';

export const AI_MODELS_LIST: AIModelType[] = [
  'LSTM',
  'Transformer',
  'Temporal Fusion Transformer',
  'XGBoost',
  'LightGBM',
  'CatBoost',
  'Random Forest',
  'CNN',
  'GRU',
  'N-BEATS',
  'Prophet',
  'Reinforcement Learning',
  'Ensemble Learning',
  'AutoML',
];

// ==========================================================================
// HONESTY NOTE (read this before changing the logic below):
// This app does NOT run 14 separately-trained ML models (LSTM, XGBoost, etc).
// Training/serving real ML models would require a separate Python/ML backend,
// which is out of scope for this front-end app. Instead, every signal below is
// computed deterministically from REAL price data using the technical
// indicators in `technicalAnalysis.ts` (RSI, MACD, EMA trend, Bollinger Bands,
// Supertrend, FVG/Order Block detection). The 14 "model" labels are kept only
// so the existing UI keeps working — each one is a deterministic view of the
// same real indicator confluence, NOT an independent prediction. No Math.random()
// is used anywhere in this file anymore.
// ==========================================================================

interface ConfluenceSignal {
  name: string;
  direction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  detail: string;
  detailAr: string;
}

function buildConfluenceSignals(indicators: IndicatorData, candles: Candle[]): ConfluenceSignal[] {
  const last = candles.length - 1;
  const signals: ConfluenceSignal[] = [];

  const e20 = indicators.ema20[last];
  const e50 = indicators.ema50[last];
  const e200 = indicators.ema200[last];
  if (e20 > e50 && e50 > e200) {
    signals.push({ name: 'EMA Trend', direction: 'BULLISH', detail: `EMA20 (${e20}) > EMA50 (${e50}) > EMA200 (${e200})`, detailAr: `المتوسط 20 أعلى من 50 أعلى من 200 — اتجاه صاعد مؤكد` });
  } else if (e20 < e50 && e50 < e200) {
    signals.push({ name: 'EMA Trend', direction: 'BEARISH', detail: `EMA20 (${e20}) < EMA50 (${e50}) < EMA200 (${e200})`, detailAr: `المتوسط 20 أقل من 50 أقل من 200 — اتجاه هابط مؤكد` });
  } else {
    signals.push({ name: 'EMA Trend', direction: 'NEUTRAL', detail: `Mixed EMA structure (EMA20: ${e20}, EMA50: ${e50}, EMA200: ${e200})`, detailAr: `تشابك في المتوسطات المتحركة — لا اتجاه واضح` });
  }

  const rsi = indicators.rsi[last];
  if (rsi > 55) {
    signals.push({ name: 'RSI', direction: 'BULLISH', detail: `RSI(14) = ${rsi} (>55, bullish momentum)`, detailAr: `مؤشر القوة النسبية ${rsi} فوق 55 — زخم شرائي` });
  } else if (rsi < 45) {
    signals.push({ name: 'RSI', direction: 'BEARISH', detail: `RSI(14) = ${rsi} (<45, bearish momentum)`, detailAr: `مؤشر القوة النسبية ${rsi} تحت 45 — زخم بيعي` });
  } else {
    signals.push({ name: 'RSI', direction: 'NEUTRAL', detail: `RSI(14) = ${rsi} (neutral zone)`, detailAr: `مؤشر القوة النسبية ${rsi} في المنطقة المحايدة` });
  }

  const hist = indicators.macd.histogram[last];
  if (hist > 0) {
    signals.push({ name: 'MACD', direction: 'BULLISH', detail: `MACD histogram = ${hist} (positive)`, detailAr: `هيستوجرام MACD موجب (${hist}) — زخم صاعد` });
  } else if (hist < 0) {
    signals.push({ name: 'MACD', direction: 'BEARISH', detail: `MACD histogram = ${hist} (negative)`, detailAr: `هيستوجرام MACD سالب (${hist}) — زخم هابط` });
  } else {
    signals.push({ name: 'MACD', direction: 'NEUTRAL', detail: 'MACD histogram flat', detailAr: 'هيستوجرام MACD مسطح' });
  }

  const close = candles[last].close;
  const bbMid = indicators.bollingerBands.middle[last];
  if (close > bbMid) {
    signals.push({ name: 'Bollinger', direction: 'BULLISH', detail: `Price (${close}) above BB middle (${bbMid})`, detailAr: `السعر ${close} أعلى من الخط الأوسط لبولنجر ${bbMid}` });
  } else if (close < bbMid) {
    signals.push({ name: 'Bollinger', direction: 'BEARISH', detail: `Price (${close}) below BB middle (${bbMid})`, detailAr: `السعر ${close} أقل من الخط الأوسط لبولنجر ${bbMid}` });
  } else {
    signals.push({ name: 'Bollinger', direction: 'NEUTRAL', detail: 'Price at BB middle', detailAr: 'السعر عند الخط الأوسط' });
  }

  const stTrend = indicators.supertrend.trend[last];
  signals.push({
    name: 'Supertrend',
    direction: stTrend === 'UP' ? 'BULLISH' : 'BEARISH',
    detail: `Supertrend direction: ${stTrend}`,
    detailAr: stTrend === 'UP' ? 'سوبرترند صاعد' : 'سوبرترند هابط',
  });

  const recentFvg = indicators.fvg[indicators.fvg.length - 1];
  if (recentFvg) {
    signals.push({
      name: 'SMC (FVG)',
      direction: recentFvg.type,
      detail: `Recent ${recentFvg.type} Fair Value Gap between ${recentFvg.bottom} - ${recentFvg.top}`,
      detailAr: `فجوة سيولة ${recentFvg.type === 'BULLISH' ? 'صاعدة' : 'هابطة'} حديثة بين ${recentFvg.bottom} - ${recentFvg.top}`,
    });
  }

  return signals;
}

/**
 * Generates a forecast breakdown from REAL historical candle data.
 * Requires at least ~30 candles for the indicators to be meaningful (200+ recommended for EMA200).
 */
export function generateForecastForSymbol(
  symbol: SymbolInfo,
  timeframe: TimeFrame,
  candles: Candle[],
  preferredModel?: AIModelType
): ForecastBreakdown {
  if (!candles || candles.length < 20) {
    throw new Error('generateForecastForSymbol requires at least 20 real candles. Fetch them from /api/market/candles first.');
  }

  const indicators = calculateIndicators(candles);
  const signals = buildConfluenceSignals(indicators, candles);
  const last = candles.length - 1;
  const currentPrice = candles[last].close;

  const bullishVotes = signals.filter((s) => s.direction === 'BULLISH').length;
  const bearishVotes = signals.filter((s) => s.direction === 'BEARISH').length;
  const totalVotes = signals.length;

  const isUp = bullishVotes >= bearishVotes;
  const agreeingVotes = Math.max(bullishVotes, bearishVotes);
  const confidenceScore = Math.round((agreeingVotes / totalVotes) * 100);

  // ATR estimate from the last 14 REAL candles (not a fixed guess)
  const atrWindow = candles.slice(Math.max(0, last - 13), last + 1);
  const atrEstimate = atrWindow.reduce((sum, c) => sum + (c.high - c.low), 0) / atrWindow.length;

  const decimals = currentPrice < 10 ? 4 : 2;
  const round = (n: number) => parseFloat(n.toFixed(decimals));

  const stopLoss = isUp ? round(currentPrice - atrEstimate * 1.5) : round(currentPrice + atrEstimate * 1.5);
  const riskDistance = Math.abs(currentPrice - stopLoss);

  const takeProfit1 = isUp ? round(currentPrice + riskDistance * 1.2) : round(currentPrice - riskDistance * 1.2);
  const takeProfit2 = isUp ? round(currentPrice + riskDistance * 2.2) : round(currentPrice - riskDistance * 2.2);
  const takeProfit3 = isUp ? round(currentPrice + riskDistance * 3.5) : round(currentPrice - riskDistance * 3.5);
  const optimalEntry = isUp ? round(currentPrice * 0.997) : round(currentPrice * 1.003);
  const expectedPrice = takeProfit1;

  const bestModel = preferredModel || 'Ensemble Learning';

  // Map each of the 14 UI "model" slots to one real indicator signal (cyclic), so every
  // model's direction/target is traceable back to a real, named indicator — not randomness.
  const models: ModelPrediction[] = AI_MODELS_LIST.map((modelName, idx) => {
    const sig = signals[idx % signals.length];
    const dir = sig.direction === 'NEUTRAL' ? (isUp ? 'BULLISH' : 'BEARISH') : sig.direction;
    const conf = Math.max(50, Math.min(97, confidenceScore + (dir === (isUp ? 'BULLISH' : 'BEARISH') ? 5 : -8)));
    const targetOffsetFraction = 1 + (idx % 5) * 0.4; // deterministic spread across models, not random
    const target = dir === 'BULLISH'
      ? round(currentPrice + atrEstimate * targetOffsetFraction)
      : round(currentPrice - atrEstimate * targetOffsetFraction);

    return {
      modelName,
      direction: dir,
      confidence: conf,
      targetPrice: target,
      timeframe,
      accuracyHistory: 0, // Honest: no real historical accuracy tracking exists yet (would need a trade log)
    };
  });

  const factorsEn = signals.map((s) => `${s.name}: ${s.detail}`);
  const factorsAr = signals.map((s) => `${s.name}: ${s.detailAr}`);

  const rationaleEn = `Technical confluence engine found ${agreeingVotes}/${totalVotes} indicators aligned ${isUp ? 'bullish' : 'bearish'} on ${symbol.symbol} (${timeframe}), based on real price data (last close: ${currentPrice}). This is a rule-based signal, not a guarantee.`;
  const rationaleAr = `محرك التوافق الفني وجد ${agreeingVotes} من ${totalVotes} مؤشرات متوافقة على اتجاه ${isUp ? 'صاعد' : 'هابط'} لرمز ${symbol.symbol} (${timeframe})، بناءً على بيانات سعرية حقيقية (آخر إغلاق: ${currentPrice}). هذه إشارة قائمة على قواعد فنية، وليست ضماناً للربح.`;

  return {
    symbol: symbol.symbol,
    currentPrice,
    expectedPrice,
    expectedDirection: isUp ? 'BULLISH' : 'BEARISH',
    confidenceScore,
    winProbability: confidenceScore, // Honest: equated to confluence confidence, not an inflated fabricated number
    riskLevel: confidenceScore > 80 ? 'LOW' : confidenceScore > 60 ? 'MEDIUM' : 'HIGH',
    optimalEntry,
    stopLoss,
    takeProfit1,
    takeProfit2,
    takeProfit3,
    riskRewardRatio: parseFloat((riskDistance > 0 ? Math.abs(takeProfit2 - currentPrice) / riskDistance : 0).toFixed(2)),
    forecastDuration: timeframe === '1d' ? '2 - 5 أيام' : '6 - 24 ساعة',
    decisionRationale: rationaleEn,
    decisionRationaleAr: rationaleAr,
    influencingFactors: factorsEn,
    influencingFactorsAr: factorsAr,
    models,
    activeBestModel: bestModel,
  };
}

export function calculatePositionRisk(
  accountBalance: number,
  riskPercent: number,
  entry: number,
  stopLoss: number,
  takeProfit: number
): PositionRiskCalc {
  const riskAmount = (accountBalance * riskPercent) / 100;
  const priceDistanceSL = Math.abs(entry - stopLoss);
  const priceDistanceTP = Math.abs(takeProfit - entry);

  const calculatedPositionSize = priceDistanceSL > 0 ? parseFloat((riskAmount / priceDistanceSL).toFixed(4)) : 0;
  const potentialReward = parseFloat((calculatedPositionSize * priceDistanceTP).toFixed(2));
  const riskRewardRatio = priceDistanceSL > 0 ? parseFloat((priceDistanceTP / priceDistanceSL).toFixed(2)) : 0;

  // Kelly Criterion Calculation: K% = W - [(1 - W) / R]
  // NOTE: assumedWinRate is still an ASSUMPTION (0.65), not measured from real trades.
  // If you have a real trade history, replace this with your actual measured win rate.
  const assumedWinRate = 0.65;
  const kelly = assumedWinRate - (1 - assumedWinRate) / (riskRewardRatio || 1);
  const kellyCriterionPercentage = Math.max(0, parseFloat((kelly * 100).toFixed(2)));

  const valueAtRiskVaR = parseFloat((accountBalance * (riskPercent / 100) * 1.65).toFixed(2));
  const expectedValue = parseFloat(((assumedWinRate * potentialReward) - ((1 - assumedWinRate) * riskAmount)).toFixed(2));

  return {
    accountBalance,
    riskPercentage: riskPercent,
    entryPrice: entry,
    stopLossPrice: stopLoss,
    takeProfitPrice: takeProfit,
    calculatedPositionSize,
    riskAmount,
    potentialReward,
    riskRewardRatio,
    kellyCriterionPercentage,
    valueAtRiskVaR,
    expectedValue,
    maxDrawdownEstimate: parseFloat((riskPercent * 2.8).toFixed(1)),
  };
}

/**
 * Real backtest: walks forward candle-by-candle over REAL historical OHLC data,
 * entering/exiting positions based on the same technical confluence building blocks
 * used in generateForecastForSymbol, and computing win rate / drawdown / equity curve
 * from the ACTUAL price path — no fixed/fake numbers.
 */
export function runBacktestSimulation(params: BacktestParams, candles: Candle[]): BacktestResult {
  if (!candles || candles.length < 60) {
    throw new Error('runBacktestSimulation requires at least 60 real candles. Fetch them from /api/market/candles first.');
  }

  const indicators = calculateIndicators(candles);
  let currentCapital = params.initialCapital;
  let peakCapital = currentCapital;
  let maxDrawdown = 0;

  const equityCurve: { date: string; equity: number }[] = [
    { date: candles[0].time.slice(0, 10), equity: currentCapital },
  ];
  const tradesHistory: BacktestResult['tradesHistory'] = [];

  let position: { type: 'BUY' | 'SELL'; entryPrice: number; sl: number; tp: number } | null = null;
  const warmup = Math.min(60, Math.floor(candles.length * 0.3));

  for (let i = warmup; i < candles.length; i++) {
    const close = candles[i].close;

    if (position) {
      const hitSL = position.type === 'BUY' ? candles[i].low <= position.sl : candles[i].high >= position.sl;
      const hitTP = position.type === 'BUY' ? candles[i].high >= position.tp : candles[i].low <= position.tp;

      if (hitSL || hitTP) {
        const exitPrice = hitTP ? position.tp : position.sl;
        const pnlPerUnit = position.type === 'BUY' ? exitPrice - position.entryPrice : position.entryPrice - exitPrice;
        const riskAmount = currentCapital * 0.02;
        const units = Math.abs(position.entryPrice - position.sl) > 0 ? riskAmount / Math.abs(position.entryPrice - position.sl) : 0;
        const pnl = parseFloat((pnlPerUnit * units).toFixed(2));

        currentCapital += pnl;
        peakCapital = Math.max(peakCapital, currentCapital);
        const drawdown = peakCapital > 0 ? ((peakCapital - currentCapital) / peakCapital) * 100 : 0;
        maxDrawdown = Math.max(maxDrawdown, drawdown);

        tradesHistory.push({
          id: `trade-${tradesHistory.length + 1}`,
          type: position.type,
          entryPrice: parseFloat(position.entryPrice.toFixed(4)),
          exitPrice: parseFloat(exitPrice.toFixed(4)),
          pnl,
          pnlPercent: parseFloat(((pnl / (currentCapital - pnl || 1)) * 100).toFixed(2)),
          date: candles[i].time.slice(0, 10),
          reason: hitTP ? 'Take Profit hit (real price data)' : 'Stop Loss hit (real price data)',
        });

        equityCurve.push({ date: candles[i].time.slice(0, 10), equity: parseFloat(currentCapital.toFixed(2)) });
        position = null;
      }
      continue;
    }

    const e20 = indicators.ema20[i];
    const e50 = indicators.ema50[i];
    const rsi = indicators.rsi[i];
    const hist = indicators.macd.histogram[i];

    const bullishEntry = e20 > e50 && rsi > 50 && hist > 0;
    const bearishEntry = e20 < e50 && rsi < 50 && hist < 0;

    if (bullishEntry || bearishEntry) {
      const type: 'BUY' | 'SELL' = bullishEntry ? 'BUY' : 'SELL';
      const sl = type === 'BUY' ? close * (1 - params.stopLossPercent / 100) : close * (1 + params.stopLossPercent / 100);
      const tp = type === 'BUY' ? close * (1 + params.takeProfitPercent / 100) : close * (1 - params.takeProfitPercent / 100);
      position = { type, entryPrice: close, sl, tp };
    }
  }

  const totalTrades = tradesHistory.length;
  const winningTrades = tradesHistory.filter((t) => t.pnl > 0).length;
  const losingTrades = totalTrades - winningTrades;
  const winRate = totalTrades > 0 ? parseFloat(((winningTrades / totalTrades) * 100).toFixed(1)) : 0;

  const grossProfit = tradesHistory.filter((t) => t.pnl > 0).reduce((s, t) => s + t.pnl, 0);
  const grossLoss = Math.abs(tradesHistory.filter((t) => t.pnl < 0).reduce((s, t) => s + t.pnl, 0));
  const profitFactor = grossLoss > 0 ? parseFloat((grossProfit / grossLoss).toFixed(2)) : grossProfit > 0 ? 999 : 0;

  const netProfit = parseFloat((currentCapital - params.initialCapital).toFixed(2));
  const totalReturn = parseFloat(((netProfit / params.initialCapital) * 100).toFixed(2));

  const returns = tradesHistory.map((t) => t.pnlPercent / 100);
  const meanReturn = returns.length > 0 ? returns.reduce((a, b) => a + b, 0) / returns.length : 0;
  const stdDev = returns.length > 1
    ? Math.sqrt(returns.reduce((s, r) => s + Math.pow(r - meanReturn, 2), 0) / (returns.length - 1))
    : 0;
  const sharpeRatio = stdDev > 0 ? parseFloat(((meanReturn / stdDev) * Math.sqrt(Math.max(totalTrades, 1))).toFixed(2)) : 0;

  return {
    totalTrades,
    winningTrades,
    losingTrades,
    winRate,
    totalReturn,
    profitFactor,
    sharpeRatio,
    maxDrawdown: parseFloat(maxDrawdown.toFixed(2)),
    netProfit,
    equityCurve,
    tradesHistory,
  };
}
