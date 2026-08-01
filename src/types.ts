export type MarketCategory = 'crypto' | 'stocks' | 'forex' | 'commodities' | 'indices' | 'futures' | 'options';

export type TimeFrame = '1m' | '5m' | '15m' | '1h' | '4h' | '1d' | '1w';

export interface Candle {
  time: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SymbolInfo {
  id: string;
  symbol: string;
  name: string;
  category: MarketCategory;
  price: number;
  change24h: number;
  change24hAmount: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  currency: string;
  icon?: string;
  favorite?: boolean;
}

export type AIModelType =
  | 'LSTM'
  | 'Transformer'
  | 'Temporal Fusion Transformer'
  | 'XGBoost'
  | 'LightGBM'
  | 'CatBoost'
  | 'Random Forest'
  | 'CNN'
  | 'GRU'
  | 'N-BEATS'
  | 'Prophet'
  | 'Reinforcement Learning'
  | 'Ensemble Learning'
  | 'AutoML';

export interface ModelPrediction {
  modelName: AIModelType;
  direction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidence: number; // 0 to 100
  targetPrice: number;
  timeframe: TimeFrame;
  accuracyHistory: number; // 0 to 100
}

export interface ForecastBreakdown {
  symbol: string;
  currentPrice: number;
  expectedPrice: number;
  expectedDirection: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidenceScore: number; // 0 - 100%
  winProbability: number; // 0 - 100%
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  optimalEntry: number;
  stopLoss: number;
  takeProfit1: number;
  takeProfit2: number;
  takeProfit3: number;
  riskRewardRatio: number;
  forecastDuration: string;
  decisionRationale: string;
  decisionRationaleAr: string;
  influencingFactors: string[];
  influencingFactorsAr: string[];
  models: ModelPrediction[];
  activeBestModel: AIModelType;
}

export type PatternType =
  | 'Breakout'
  | 'Fake Breakout'
  | 'Pullback'
  | 'Trend Continuation'
  | 'Sideway Consolidation'
  | 'Volume Spike'
  | 'Liquidity Grab'
  | 'Order Block (OB)'
  | 'Fair Value Gap (FVG)'
  | 'Market Structure Shift'
  | 'Wyckoff Accumulation'
  | 'Wyckoff Distribution'
  | 'Smart Money Concept (SMC)'
  | 'ICT Judas Swing'
  | 'Bullish Divergence'
  | 'Bearish Divergence'
  | 'Head & Shoulders'
  | 'Double Top'
  | 'Double Bottom'
  | 'Ascending Triangle'
  | 'Bull Flag'
  | 'Cup & Handle';

export interface ScannerResult {
  id: string;
  symbol: string;
  category: MarketCategory;
  pattern: PatternType;
  timeframe: TimeFrame;
  direction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidence: number;
  detectedAt: string;
  priceAtDetection: number;
  status: 'ACTIVE' | 'TRIGGERED' | 'EXPIRED';
  descriptionAr: string;
  descriptionEn: string;
}

export interface NewsItem {
  id: string;
  title: string;
  titleAr: string;
  source: string;
  publishedAt: string;
  sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  sentimentScore: number; // -1.0 to 1.0
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  affectedSymbols: string[];
  affectedSectors: string[];
  duration: string;
  summaryAr: string;
  summaryEn: string;
  url?: string;
}

export interface SocialSentiment {
  overallScore: number; // 0 - 100 (0 = Extreme Fear, 100 = Extreme Greed)
  status: 'EXTREME_FEAR' | 'FEAR' | 'NEUTRAL' | 'GREED' | 'EXTREME_GREED';
  xScore: number;
  redditScore: number;
  telegramScore: number;
  discordScore: number;
  googleTrendsScore: number;
  topTrendingKeywords: string[];
}

export type AssetClassType = 'GOLD' | 'STOCKS' | 'CRYPTO' | 'FOREX' | 'GENERAL';

export interface StrategyItem {
  id: string;
  titleAr: string;
  titleEn: string;
  assetClass: AssetClassType;
  categoryNameAr: string;
  categoryNameEn: string;
  badge: string;
  timeframes: TimeFrame[];
  winRate: number; // % e.g. 84.5
  profitFactor: number; // e.g. 2.45
  sharpeRatio: number; // e.g. 2.18
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  descriptionAr: string;
  descriptionEn: string;
  keyIndicatorsAr: string[];
  keyIndicatorsEn: string[];
  entryRulesAr: string[];
  entryRulesEn: string[];
  exitRulesAr: string[];
  exitRulesEn: string[];
  recommendedSymbols: string[];
  activeSignal?: {
    symbol: string;
    direction: 'BUY' | 'SELL';
    entryPrice: number;
    stopLoss: number;
    takeProfit1: number;
    takeProfit2: number;
    rrRatio: number;
    confidence: number;
    time: string;
  };
}

export interface PositionRiskCalc {
  accountBalance: number;
  riskPercentage: number;
  entryPrice: number;
  stopLossPrice: number;
  takeProfitPrice: number;
  calculatedPositionSize: number;
  riskAmount: number;
  potentialReward: number;
  riskRewardRatio: number;
  kellyCriterionPercentage: number;
  valueAtRiskVaR: number;
  expectedValue: number;
  maxDrawdownEstimate: number;
}

export interface BacktestParams {
  symbol: string;
  timeframe: TimeFrame;
  initialCapital: number;
  strategy: 'SMC_ICT_Breakout' | 'AI_MultiModel_Ensemble' | 'Trend_Following_EMA' | 'RSI_Mean_Reversion' | 'Wyckoff_OrderBlock';
  stopLossPercent: number;
  takeProfitPercent: number;
  modelType: AIModelType;
  startDate: string;
  endDate: string;
}

export interface BacktestResult {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number; // %
  totalReturn: number; // %
  profitFactor: number;
  sharpeRatio: number;
  maxDrawdown: number; // %
  netProfit: number;
  equityCurve: { date: string; equity: number }[];
  tradesHistory: {
    id: string;
    type: 'BUY' | 'SELL';
    entryPrice: number;
    exitPrice: number;
    pnl: number;
    pnlPercent: number;
    date: string;
    reason: string;
  }[];
}

export interface PortfolioItem {
  id: string;
  symbol: string;
  name: string;
  category: MarketCategory;
  quantity: number;
  avgBuyPrice: number;
  currentPrice: number;
  currentValue: number;
  pnl: number;
  pnlPercent: number;
  allocationPercent: number;
}

export interface SmartAlert {
  id: string;
  symbol: string;
  condition: 'PRICE_ABOVE' | 'PRICE_BELOW' | 'AI_SIGNAL_BUY' | 'AI_SIGNAL_SELL' | 'PATTERN_DETECTED';
  targetValue: string;
  channels: ('TELEGRAM' | 'EMAIL' | 'DISCORD' | 'PUSH')[];
  active: boolean;
  createdAt: string;
  lastTriggered?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  symbolContext?: string;
}

export interface EconomicEvent {
  id: string;
  time: string;
  country: string;
  event: string;
  eventAr: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  actual?: string;
  forecast?: string;
  previous?: string;
}
