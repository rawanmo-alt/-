import { Candle } from '../types';

export interface IndicatorData {
  rsi: number[];
  macd: {
    macdLine: number[];
    signalLine: number[];
    histogram: number[];
  };
  bollingerBands: {
    upper: number[];
    middle: number[];
    lower: number[];
  };
  ema20: number[];
  ema50: number[];
  ema200: number[];
  sma20: number[];
  supertrend: {
    value: number[];
    trend: ('UP' | 'DOWN')[];
  };
  orderBlocks: {
    index: number;
    price: number;
    type: 'BULLISH' | 'BEARISH';
    high: number;
    low: number;
  }[];
  fvg: {
    index: number;
    type: 'BULLISH' | 'BEARISH';
    top: number;
    bottom: number;
  }[];
}

export function calculateIndicators(candles: Candle[]): IndicatorData {
  const closes = candles.map((c) => c.close);
  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const len = candles.length;

  // 1. RSI (14)
  const rsi: number[] = new Array(len).fill(50);
  if (len > 14) {
    let gains = 0;
    let losses = 0;
    for (let i = 1; i <= 14; i++) {
      const diff = closes[i] - closes[i - 1];
      if (diff >= 0) gains += diff;
      else losses -= diff;
    }
    let avgGain = gains / 14;
    let avgLoss = losses / 14;

    for (let i = 15; i < len; i++) {
      const diff = closes[i] - closes[i - 1];
      if (diff >= 0) {
        avgGain = (avgGain * 13 + diff) / 14;
        avgLoss = (avgLoss * 13) / 14;
      } else {
        avgGain = (avgGain * 13) / 14;
        avgLoss = (avgLoss * 13 - diff) / 14;
      }
      const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      rsi[i] = parseFloat((100 - 100 / (1 + rs)).toFixed(2));
    }
  }

  // Helper EMA
  const calcEMA = (period: number): number[] => {
    const result: number[] = new Array(len).fill(closes[0] || 0);
    if (len < period) return result;
    const k = 2 / (period + 1);
    let sum = 0;
    for (let i = 0; i < period; i++) sum += closes[i];
    result[period - 1] = sum / period;
    for (let i = period; i < len; i++) {
      result[i] = closes[i] * k + result[i - 1] * (1 - k);
    }
    return result.map((v) => parseFloat(v.toFixed(2)));
  };

  const ema20 = calcEMA(20);
  const ema50 = calcEMA(50);
  const ema200 = calcEMA(200);

  // SMA 20
  const sma20: number[] = new Array(len).fill(closes[0] || 0);
  for (let i = 19; i < len; i++) {
    let sum = 0;
    for (let j = i - 19; j <= i; j++) sum += closes[j];
    sma20[i] = parseFloat((sum / 20).toFixed(2));
  }

  // Bollinger Bands
  const bbUpper: number[] = new Array(len).fill(0);
  const bbMiddle: number[] = [...sma20];
  const bbLower: number[] = new Array(len).fill(0);

  for (let i = 19; i < len; i++) {
    const avg = sma20[i];
    let varianceSum = 0;
    for (let j = i - 19; j <= i; j++) {
      varianceSum += Math.pow(closes[j] - avg, 2);
    }
    const stdDev = Math.sqrt(varianceSum / 20);
    bbUpper[i] = parseFloat((avg + 2 * stdDev).toFixed(2));
    bbLower[i] = parseFloat((avg - 2 * stdDev).toFixed(2));
  }

  // MACD (12, 26, 9)
  const ema12 = calcEMA(12);
  const ema26 = calcEMA(26);
  const macdLine = ema12.map((val, idx) => parseFloat((val - ema26[idx]).toFixed(2)));

  // Signal Line (9-period EMA of MACD)
  const signalLine: number[] = new Array(len).fill(0);
  const k9 = 2 / (9 + 1);
  for (let i = 26; i < len; i++) {
    if (i === 26) signalLine[i] = macdLine[i];
    else signalLine[i] = macdLine[i] * k9 + signalLine[i - 1] * (1 - k9);
    signalLine[i] = parseFloat(signalLine[i].toFixed(2));
  }
  const histogram = macdLine.map((val, idx) => parseFloat((val - signalLine[idx]).toFixed(2)));

  // Supertrend
  const stValue: number[] = new Array(len).fill(0);
  const stTrend: ('UP' | 'DOWN')[] = new Array(len).fill('UP');
  for (let i = 1; i < len; i++) {
    const atr = Math.abs(highs[i] - lows[i]);
    const hl2 = (highs[i] + lows[i]) / 2;
    const upperBand = hl2 + 2 * atr;
    const lowerBand = hl2 - 2 * atr;

    if (closes[i] > (stValue[i - 1] || lowerBand)) {
      stTrend[i] = 'UP';
      stValue[i] = parseFloat(lowerBand.toFixed(2));
    } else {
      stTrend[i] = 'DOWN';
      stValue[i] = parseFloat(upperBand.toFixed(2));
    }
  }

  // Order Blocks & FVG Detection
  const orderBlocks: IndicatorData['orderBlocks'] = [];
  const fvg: IndicatorData['fvg'] = [];

  for (let i = 2; i < len - 1; i++) {
    // Fair Value Gap
    // Bullish FVG: Low of candle i > High of candle i-2
    if (lows[i] > highs[i - 2] + (highs[i - 2] * 0.001)) {
      fvg.push({
        index: i,
        type: 'BULLISH',
        top: parseFloat(lows[i].toFixed(2)),
        bottom: parseFloat(highs[i - 2].toFixed(2)),
      });
    }
    // Bearish FVG: High of candle i < Low of candle i-2
    else if (highs[i] < lows[i - 2] - (lows[i - 2] * 0.001)) {
      fvg.push({
        index: i,
        type: 'BEARISH',
        top: parseFloat(lows[i - 2].toFixed(2)),
        bottom: parseFloat(highs[i].toFixed(2)),
      });
    }

    // Bullish Order Block: Last bearish candle before strong bullish impulse
    if (candles[i - 1].close < candles[i - 1].open && candles[i].close > candles[i].open * 1.01) {
      orderBlocks.push({
        index: i - 1,
        price: candles[i - 1].close,
        type: 'BULLISH',
        high: candles[i - 1].high,
        low: candles[i - 1].low,
      });
    }
  }

  return {
    rsi,
    macd: { macdLine, signalLine, histogram },
    bollingerBands: { upper: bbUpper, middle: bbMiddle, lower: bbLower },
    ema20,
    ema50,
    ema200,
    sma20,
    supertrend: { value: stValue, trend: stTrend },
    orderBlocks: orderBlocks.slice(-3),
    fvg: fvg.slice(-3),
  };
}
