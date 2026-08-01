import { StrategyItem } from '../types';

export const MODERN_STRATEGIES_LIST: StrategyItem[] = [
  // =========================================================
  // 1. GOLD SPECIFIC STRATEGIES (استراتيجيات خاصة بالذهب XAU/USD)
  // =========================================================
  {
    id: 'gold-smc-london-sweep',
    titleAr: 'صيد السيولة واختراق نطاق لندن للذهب (SMC London/NY Liquidity Raid)',
    titleEn: 'SMC London & NY Liquidity Sweep for Gold',
    assetClass: 'GOLD',
    categoryNameAr: 'استراتيجيات الذهب (Gold & Commodities)',
    categoryNameEn: 'Gold & Commodities Strategies',
    badge: 'XAU/USD SPECIALIZED',
    timeframes: ['5m', '15m', '1h'],
    winRate: 86.4,
    profitFactor: 2.85,
    sharpeRatio: 2.42,
    riskLevel: 'MEDIUM',
    descriptionAr: 'استراتيجية صممت خصيصاً لتحركات الذهب الشرسة خلال افتتاح جلسة لندن (08:00 GMT) ونيويورك (13:30 GMT). ترصد عملية كسر قمة أو قاع الجلسة الآسيوية لتصفية المتداولين الصغار (Liquidity Sweep)، ثم الدخول الفوري مع اتجاه المؤسسات المالية عند ظهور FVG على إطار الـ 5 دقائق.',
    descriptionEn: 'Engineered for Gold’s violent volatility during London (08:00 GMT) and NY Overlap. Targets Asian session High/Low liquidity sweeps, entering immediately upon M5 Fair Value Gap (FVG) displacement.',
    keyIndicatorsAr: [
      'Asian Session High/Low Box Range',
      'Fair Value Gap (FVG) M5/M15 Detector',
      'Institutional Displacement Volume',
      'Gold Order Block (OB)'
    ],
    keyIndicatorsEn: [
      'Asian Session High/Low Box Range',
      'Fair Value Gap (FVG) M5/M15 Detector',
      'Institutional Displacement Volume',
      'Gold Order Block (OB)'
    ],
    entryRulesAr: [
      'انتظار مسح سيولة قمة أو قاع الجلسة الآسيوية خلال أول ساعة من افتتاح لندن.',
      'تكون شمعة ابتلاعية مؤسسية (Displacement Candle) تترك الفجوة السعرية (FVG).',
      'تحديد أمر الشراء/البيع المباشر عند إعادة اختبار Fair Value Gap.'
    ],
    entryRulesEn: [
      'Wait for Asian High/Low liquidity sweep in the first hour of London Open.',
      'Identify M5 institutional displacement leaving a Fair Value Gap (FVG).',
      'Place Limit order on FVG retest with Stop Loss beyond the liquidity sweep wick.'
    ],
    exitRulesAr: [
      'هدف أول (TP1): قمة/قاع الجلسة المفتوحة (Risk-Reward 1:2).',
      'هدف ثاني (TP2): السيولة المقابلة (Risk-Reward 1:3.5).',
      'وقف الخسارة: أعلى/أدنى ذيل شمعة مسح السيولة.'
    ],
    exitRulesEn: [
      'TP1: Nearest swing liquidity pool (1:2 R/R).',
      'TP2: Opposite session high/low (1:3.5 R/R).',
      'SL: Placed strictly behind the liquidity sweep high/low wick.'
    ],
    recommendedSymbols: ['XAU/USD', 'XAG/USD', 'WTI/USD'],
    activeSignal: {
      symbol: 'XAU/USD',
      direction: 'BUY',
      entryPrice: 2744.50,
      stopLoss: 2736.00,
      takeProfit1: 2761.00,
      takeProfit2: 2778.00,
      rrRatio: 3.2,
      confidence: 91,
      time: 'الآن (مباشر)'
    }
  },
  {
    id: 'gold-dxy-real-yields',
    titleAr: 'مصفوفة ارتباط الذهب بمؤشر الدولار وعوائد السندات (DXY & Real Yield Divergence)',
    titleEn: 'Gold DXY & US10Y Real Yield Matrix',
    assetClass: 'GOLD',
    categoryNameAr: 'استراتيجيات الذهب (Gold & Commodities)',
    categoryNameEn: 'Gold & Commodities Strategies',
    badge: 'INTERMARKET MACRO',
    timeframes: ['15m', '1h', '4h'],
    winRate: 83.2,
    profitFactor: 2.65,
    sharpeRatio: 2.15,
    riskLevel: 'LOW',
    descriptionAr: 'تستفيد هذه الاستراتيجية المتقدمة من الانحراف غير المعتاد (Divergence) بين سعر الذهب ومؤشر الدولار DXY وعوائد السندات الأمريكية الحقيقية (US10Y Real Yields). عندما يرتفع الذهب بالرغم من صعود الدولار، فإن هذا يشير إلى تحوط مؤسسي ضخم يسبق انطلاقة صعودية انفجارية.',
    descriptionEn: 'Capitalizes on macro divergence between Gold, Dollar Index (DXY), and US 10-Year Real Yields. Detects institutional safe-haven accumulation when Gold holds firm despite rising DXY.',
    keyIndicatorsAr: [
      'DXY 15m Momentum Overlay',
      'US 10-Year Real Yield Spread Index',
      'Gold Relative Strength vs Real Rates',
      'Institutional Volume Delta'
    ],
    keyIndicatorsEn: [
      'DXY 15m Momentum Overlay',
      'US 10-Year Real Yield Spread Index',
      'Gold Relative Strength vs Real Rates',
      'Institutional Volume Delta'
    ],
    entryRulesAr: [
      'رصد انخفاض أو استقرار عوائد السندات الحقيقية بينما يسجل DXY قمة مؤقتة.',
      'تأكيد ثبات الذهب فوق مستويات الدعم الهيكلية (Key Support).',
      'الدخول شراء عند كسر مؤشر القوة النسبية للذهب لخط الـ 60 على إطار الساعتين.'
    ],
    entryRulesEn: [
      'Detect real yields stabilizing while DXY tops out.',
      'Confirm Gold establishing higher-low support structure.',
      'Enter Buy on Gold hourly breakout above key resistance with volume pulse.'
    ],
    exitRulesAr: [
      'هدف أول: مستويات التوسع فيبوناتشي 161.8%.',
      'هدف ثاني: القمة التاريخية السابقة.',
      'وقف الخسارة: كسر كسر القاع الهيكلي الأخير بـ 3 دولارات.'
    ],
    exitRulesEn: [
      'TP1: 161.8% Fibonacci expansion level.',
      'TP2: Previous swing high / All-time high resistance.',
      'SL: $3.00 below the recent structural higher-low pivot.'
    ],
    recommendedSymbols: ['XAU/USD', 'XAG/USD'],
    activeSignal: {
      symbol: 'XAU/USD',
      direction: 'BUY',
      entryPrice: 2748.20,
      stopLoss: 2739.00,
      takeProfit1: 2768.00,
      takeProfit2: 2785.00,
      rrRatio: 2.8,
      confidence: 88,
      time: 'منذ 12 دقيقة'
    }
  },
  {
    id: 'gold-volatility-channel',
    titleAr: 'توسع الفولاتيلتي واختراق قنوات ATR للذهب (Gold ATR Volatility Breakout)',
    titleEn: 'Gold Volatility Channel & ATR Expansion',
    assetClass: 'GOLD',
    categoryNameAr: 'استراتيجيات الذهب (Gold & Commodities)',
    categoryNameEn: 'Gold & Commodities Strategies',
    badge: 'MOMENTUM EXPANSION',
    timeframes: ['15m', '1h'],
    winRate: 81.5,
    profitFactor: 2.40,
    sharpeRatio: 1.98,
    riskLevel: 'MEDIUM',
    descriptionAr: 'استراتيجية تعتمد على تحركات نطاق الذهب المتفجر عند الضغط السعري (Squeeze). تقيس تضيق قنوات Keltner مع ATR(14). عند خروج الذهب من مرحلة التذبذب وتجاوز النطاق بحد أدنى 2.5 أضعاف متوسط نطاق التداول، يتم الدخول مع الاتجاه القوي.',
    descriptionEn: 'Triggers during Gold volatility squeezes using Keltner Channels & ATR(14) expansion. Captures explosive 30-80 pip Gold runs when ATR spikes above 2.5x historical baseline.',
    keyIndicatorsAr: [
      'ATR(14) Volatility Spike Radar',
      'Keltner Channel Squeeze Indicator',
      'Volume Weighted Average Price (VWAP)',
      'Directional Movement Index (DMI)'
    ],
    keyIndicatorsEn: [
      'ATR(14) Volatility Spike Radar',
      'Keltner Channel Squeeze Indicator',
      'Volume Weighted Average Price (VWAP)',
      'Directional Movement Index (DMI)'
    ],
    entryRulesAr: [
      'انتظار انخفاض ATR إلى أدنى مستوياته خلال الـ 24 ساعة الماضية (Squeeze).',
      'إغلاق شمعة 15 دقيقة كاملة خارج قناة Keltner العلوية أو السفلية مع زيادة الفوليوم 200%.',
      'الدخول في اتجاه الشمعة الانفجارية.'
    ],
    entryRulesEn: [
      'Identify Gold ATR compression at 24-hour lows.',
      'Confirm a full M15 candle closing outside Keltner upper/lower boundary with 200%+ volume.',
      'Enter market order in the direction of the breakout.'
    ],
    exitRulesAr: [
      'الهدف: 3 أضعاف قيمة وقف الخسارة (R:R 1:3).',
      'تتبع وقف الخسارة متحركاً (Trailing Stop) بناءً على خط VWAP.'
    ],
    exitRulesEn: [
      'Target: 3x ATR distance (1:3 Risk/Reward).',
      'Trailing Stop: Managed along the M15 Session VWAP line.'
    ],
    recommendedSymbols: ['XAU/USD'],
    activeSignal: {
      symbol: 'XAU/USD',
      direction: 'BUY',
      entryPrice: 2746.00,
      stopLoss: 2738.50,
      takeProfit1: 2762.00,
      takeProfit2: 2775.00,
      rrRatio: 3.1,
      confidence: 85,
      time: 'منذ 35 دقيقة'
    }
  },

  // =========================================================
  // 2. STOCKS SPECIFIC STRATEGIES (استراتيجيات خاصة بالأسهم)
  // =========================================================
  {
    id: 'stocks-dark-pool-gex',
    titleAr: 'تدفق الحيتان والدارك بول وGamma Exposure للأسهم (Dark Pool & GEX Breakout)',
    titleEn: 'Dark Pool Prints & Gamma Exposure (GEX) Breakout',
    assetClass: 'STOCKS',
    categoryNameAr: 'استراتيجيات الأسهم (Equities & Stocks)',
    categoryNameEn: 'Equities & Stocks Strategies',
    badge: 'DARK POOL & OPTIONS GEX',
    timeframes: ['15m', '1h', '1d'],
    winRate: 88.2,
    profitFactor: 3.10,
    sharpeRatio: 2.75,
    riskLevel: 'LOW',
    descriptionAr: 'استراتيجية متطورة للغاية للأسهم القيادية (NVDA, AAPL, TSLA, MSFT). ترصد أحجام التداول الضخمة المخفية في منصات الدارك بول (Dark Pool Prints) المستقلة، وتقيس مستويات Gamma Exposure (GEX) لدى صناع السوق لمعرفة مناطق الصعود الإجباري (Short Squeeze / Gamma Squeeze).',
    descriptionEn: 'Ultra-institutional strategy tracking off-exchange Dark Pool print clusters and Market Maker Gamma Exposure (GEX) levels on mega-cap equities (NVDA, AAPL, TSLA, MSFT) to front-run gamma squeezes.',
    keyIndicatorsAr: [
      'Dark Pool Print Cluster Detector',
      'Market Maker GEX Zero-Flip Level',
      'Options Call/Put Volume Ratio',
      'Relative Volume (RVOL) > 3.0'
    ],
    keyIndicatorsEn: [
      'Dark Pool Print Cluster Detector',
      'Market Maker GEX Zero-Flip Level',
      'Options Call/Put Volume Ratio',
      'Relative Volume (RVOL) > 3.0'
    ],
    entryRulesAr: [
      'اكتشاف تجميع Dark Pool يزيد عن 500 مليون دولار عند مستوى السعر الحالي.',
      'تجاوز السعر لمنطقة Positive Gamma Flip (GEX Pivot) على إطار الساعتين.',
      'ارتفاع القوة النسبية للسهم مقارنة بمؤشر S&P 500.'
    ],
    entryRulesEn: [
      'Detect >$500M Dark Pool print concentration at current support/resistance.',
      'Stock crosses above the positive GEX flip boundary with institutional momentum.',
      'Relative Strength vs SPY/QQQ turns sharply bullish.'
    ],
    exitRulesAr: [
      'هدف أول: مستوى القمة السنوية الجديدة أو حاجز GEX Resistance.',
      'هدف ثاني: تحقيق جني أرباح بنسبة 1:4 بناء على المخاطرة.',
      'وقف الخسارة: أسفل مستوى دعم الدارك بول الرئيسي بـ 1.5%.'
    ],
    exitRulesEn: [
      'TP1: Nearest key GEX Resistance strike level.',
      'TP2: 1:4 Risk-Reward expansion target.',
      'SL: 1.5% below the Dark Pool support price cluster.'
    ],
    recommendedSymbols: ['NVDA', 'AAPL', 'TSLA', 'MSFT', 'S&P 500'],
    activeSignal: {
      symbol: 'NVDA',
      direction: 'BUY',
      entryPrice: 138.50,
      stopLoss: 134.20,
      takeProfit1: 147.00,
      takeProfit2: 155.00,
      rrRatio: 3.8,
      confidence: 93,
      time: 'الآن (مباشر)'
    }
  },
  {
    id: 'stocks-pead-drift',
    titleAr: 'استراتيجية انزلاق الأرباح والتقارير المالية (Post-Earnings Drift PEAD)',
    titleEn: 'Post-Earnings Announcement Drift (PEAD) Engine',
    assetClass: 'STOCKS',
    categoryNameAr: 'استراتيجيات الأسهم (Equities & Stocks)',
    categoryNameEn: 'Equities & Stocks Strategies',
    badge: 'EARNINGS SURPRISE',
    timeframes: ['1h', '1d'],
    winRate: 85.0,
    profitFactor: 2.70,
    sharpeRatio: 2.30,
    riskLevel: 'MEDIUM',
    descriptionAr: 'تستغل ظاهرة انزلاق الأرباح المؤسسية (PEAD) حيث تميل الأسهم ذات نتائج الأرباح والإيرادات الإيجابية القوية المفاجئة (EPS & Revenue Beat) للارتفاع المستمر لعدة أسابيع بعد إعلان النتائج بسبب إعادة تقييم صناديق الاستثمار الكبرى للمستهدفات.',
    descriptionEn: 'Leverages institutional Post-Earnings Announcement Drift (PEAD). When a company beats EPS/Revenue with raised guidance, institutions accumulate over 2-6 weeks, driving predictable multi-week upward drift.',
    keyIndicatorsAr: [
      'EPS & Revenue Surprise % Tracker',
      'Post-Earnings Consolidated Gap Base',
      'Institutional Net Accumulation Index',
      'RVOL Post-Earnings Volume Hold'
    ],
    keyIndicatorsEn: [
      'EPS & Revenue Surprise % Tracker',
      'Post-Earnings Consolidated Gap Base',
      'Institutional Net Accumulation Index',
      'RVOL Post-Earnings Volume Hold'
    ],
    entryRulesAr: [
      'تفوق الشركة على توقعات EPS بنسبة +15% على الأقل مع رفع التوقعات المستقبلية.',
      'تكون الفجوة السعرية (Earnings Gap) وإعادة اختبار أعلى القاع الداعم للفجوة.',
      'الدخول عند كسر قمة اليوم الأول لإعلان الأرباح بفوليوم عالٍ.'
    ],
    entryRulesEn: [
      'Company beats EPS estimates by +15% or higher with forward guidance upgrades.',
      'Stock consolidates in a high tight flag without filling the post-earnings gap.',
      'Enter Buy on breakout of Day-1 post-earnings high.'
    ],
    exitRulesAr: [
      'الهدف الأول: ارتفاع 10% من سعر الفجوة السعرية.',
      'الهدف الثاني: ارتفاع 20% مع تتبع الوقف على المتوسط المتحرك EMA 20.',
      'وقف الخسارة: أسفل الفجوة السعرية لإعلان الأرباح.'
    ],
    exitRulesEn: [
      'TP1: +10% gain from post-gap entry.',
      'TP2: +20% extension, trailing stop on EMA 20.',
      'SL: Below the low of the earnings gap day.'
    ],
    recommendedSymbols: ['NVDA', 'MSFT', 'AAPL', 'TSLA'],
    activeSignal: {
      symbol: 'AAPL',
      direction: 'BUY',
      entryPrice: 232.50,
      stopLoss: 226.00,
      takeProfit1: 245.00,
      takeProfit2: 258.00,
      rrRatio: 3.2,
      confidence: 89,
      time: 'منذ ساعة'
    }
  },
  {
    id: 'stocks-sector-rotation',
    titleAr: 'دوران القطاعات والقوة النسبية مقارنة بـ S&P 500 (Sector Rotation Alpha)',
    titleEn: 'Sector Rotation & Relative Strength Alpha',
    assetClass: 'STOCKS',
    categoryNameAr: 'استراتيجيات الأسهم (Equities & Stocks)',
    categoryNameEn: 'Equities & Stocks Strategies',
    badge: 'RELATIVE STRENGTH ALPHA',
    timeframes: ['1h', '4h', '1d'],
    winRate: 82.8,
    profitFactor: 2.50,
    sharpeRatio: 2.10,
    riskLevel: 'LOW',
    descriptionAr: 'تحدد هذه الاستراتيجية انتقال السيولة الذكية بين القطاعات المختلفة (تكنولوجيا، طاقة، بنوك، رعاية صحية) وتصطاد الأسهم التي تظهر قوة نسبية متفوقة (Outperformance) مقارنة بمؤشر S&P 500 و NASDAQ أثناء تراجعات السوق.',
    descriptionEn: 'Tracks smart money rotation across 11 market sectors. Selects top-tier market leaders demonstrating extreme relative strength (RS Line breakout) while benchmark indices pull back.',
    keyIndicatorsAr: [
      'Mansfield Relative Strength vs SPX',
      'Sector ETF Momentum Heatmap (SMH, XLK, XLE)',
      'Institutional Breadth Oscillator',
      '200-day SMA Slope Filter'
    ],
    keyIndicatorsEn: [
      'Mansfield Relative Strength vs SPX',
      'Sector ETF Momentum Heatmap (SMH, XLK, XLE)',
      'Institutional Breadth Oscillator',
      '200-day SMA Slope Filter'
    ],
    entryRulesAr: [
      'صعود القطاع التابع للسهم إلى المركز الأول أو الثاني في خريطة التدفقات.',
      'تسجيل خط القوة النسبية (RS Line) قمة جديدة قبل سعر السهم نفسه.',
      'الدخول شراء عند كسر نموذج العلم الصاعد إطار 4 ساعات.'
    ],
    entryRulesEn: [
      'Target stock’s sector ETF ranks #1 or #2 in 10-day momentum heatmap.',
      'Relative Strength line hits a new 52-week high ahead of price.',
      'Enter Buy on 4-Hour bull flag consolidation breakout.'
    ],
    exitRulesAr: [
      'هدف أول: مستويات الامتداد الهيكلي (Risk-Reward 1:2.5).',
      'وقف الخسارة: كسر قاع خط الدعم للقطاع.'
    ],
    exitRulesEn: [
      'TP1: Structural expansion target (1:2.5 R/R).',
      'SL: Below recent daily swing low.'
    ],
    recommendedSymbols: ['NVDA', 'MSFT', 'S&P 500', 'NASDAQ 100'],
    activeSignal: {
      symbol: 'MSFT',
      direction: 'BUY',
      entryPrice: 448.90,
      stopLoss: 440.00,
      takeProfit1: 468.00,
      takeProfit2: 485.00,
      rrRatio: 2.9,
      confidence: 87,
      time: 'منذ 45 دقيقة'
    }
  },

  // =========================================================
  // 3. CRYPTO SPECIFIC STRATEGIES (استراتيجيات خاصة بالعملات الرقمية)
  // =========================================================
  {
    id: 'crypto-onchain-whale-flow',
    titleAr: 'تراكم الحيتان والتدفقات خارج المنصات (Crypto Whale On-Chain Accumulation)',
    titleEn: 'On-Chain Whale Netflow & Exchange Outflow Engine',
    assetClass: 'CRYPTO',
    categoryNameAr: 'استراتيجيات العملات الرقمية (Crypto Assets)',
    categoryNameEn: 'Crypto Assets Strategies',
    badge: 'ON-CHAIN DATA & WHALES',
    timeframes: ['15m', '1h', '4h'],
    winRate: 87.5,
    profitFactor: 2.95,
    sharpeRatio: 2.60,
    riskLevel: 'MEDIUM',
    descriptionAr: 'استراتيجية أون شين متطورة تراقب حركة المحافظ الضخمة (Whale Wallets) وسحوبات العملات من المنصات المركزية (Exchange Outflows) كإشارة مؤكدة للتجميع المؤسسي قبل الاندفاعات السعرية في البيتكوين والعملات البديلة.',
    descriptionEn: 'Monitors real-time blockchain telemetry tracking massive exchange net outflows and whale wallet accumulation to capture early parabolic crypto expansions.',
    keyIndicatorsAr: [
      'Exchange Netflow Volume Tracker',
      'Whale Wallet (>1,000 BTC) Accumulation Delta',
      'NVT Golden Cross Indicator',
      'Stablecoin Supply Ratio (SSR) Oscillator'
    ],
    keyIndicatorsEn: [
      'Exchange Netflow Volume Tracker',
      'Whale Wallet (>1,000 BTC) Accumulation Delta',
      'NVT Golden Cross Indicator',
      'Stablecoin Supply Ratio (SSR) Oscillator'
    ],
    entryRulesAr: [
      'تسجيل سحوبات صافية تزيد عن 10,000 بيتكوين من المنصات خلال 24 ساعة.',
      'انخفاض المؤشر NVT أسفل خط الدعم مما يشير لتقييم منخفض مقارنة بالنشاط الشبكي.',
      'الدخول شراء فور تكون شمعة ابتلاعية صاعدة إطار الساعة.'
    ],
    entryRulesEn: [
      'Detect net exchange outflow >10,000 BTC in 24 hours.',
      'NVT ratio indicates undervaluation relative to on-chain transaction volume.',
      'Enter Buy on H1 bullish engulfing candle confirmation.'
    ],
    exitRulesAr: [
      'هدف أول: القمة المحلية السابقة (1:2.5 R/R).',
      'هدف ثاني: مستويات المقاومة الرئيسية التالية (1:4 R/R).',
      'وقف الخسارة: أسفل القاع المحلي الأخير بـ 2%.'
    ],
    exitRulesEn: [
      'TP1: Previous local high (1:2.5 R/R).',
      'TP2: Major overhead supply zone (1:4 R/R).',
      'SL: 2% below recent hourly swing low.'
    ],
    recommendedSymbols: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT'],
    activeSignal: {
      symbol: 'BTC/USDT',
      direction: 'BUY',
      entryPrice: 95200.00,
      stopLoss: 93100.00,
      takeProfit1: 98500.00,
      takeProfit2: 102000.00,
      rrRatio: 3.2,
      confidence: 92,
      time: 'الآن (مباشر)'
    }
  },
  {
    id: 'crypto-funding-cascade',
    titleAr: 'تصفية العقود الدائمة وصيد الفاندنج (Perps Funding Rate & Liquidation Hunter)',
    titleEn: 'Perps Funding Rate & Liquidation Cascade Hunter',
    assetClass: 'CRYPTO',
    categoryNameAr: 'استراتيجيات العملات الرقمية (Crypto Assets)',
    categoryNameEn: 'Crypto Assets Strategies',
    badge: 'LIQUIDATION CASCADE',
    timeframes: ['5m', '15m', '1h'],
    winRate: 84.2,
    profitFactor: 2.78,
    sharpeRatio: 2.25,
    riskLevel: 'HIGH',
    descriptionAr: 'تستهدف هذه الاستراتيجية صيد عمليات التصفية الإجبارية (Liquidation Cascades) في عقود الفيوتشرز عند وصول معدل الفاندنج (Funding Rate) لارتفاعات أو انخفاضات متطرفة، مما يعكس ازدحام المتداولين في اتجاه واحد.',
    descriptionEn: 'Hunts perpetual futures liquidation cascades when funding rates reach extreme positive/negative imbalances. Front-runs short squeezes and long liquidations with institutional precision.',
    keyIndicatorsAr: [
      'Weighted Perpetual Funding Rate Index',
      'Open Interest (OI) Spike & Collapse Meter',
      'Liquidation Heatmap Heatmap Level',
      'CVD (Cumulative Volume Delta) Divergence'
    ],
    keyIndicatorsEn: [
      'Weighted Perpetual Funding Rate Index',
      'Open Interest (OI) Spike & Collapse Meter',
      'Liquidation Heatmap Heatmap Level',
      'CVD (Cumulative Volume Delta) Divergence'
    ],
    entryRulesAr: [
      'وصول الفاندنج إلى نسبة +0.08% أو -0.08% مع تضخم Open Interest.',
      'حدث تصفية مفاجئ يفوق 20 مليون دولار في دقيقة واحدة.',
      'الدخول الفوري عكس اتجاه التصفية (Mean Reversion Buy/Sell).'
    ],
    entryRulesEn: [
      'Funding rate spikes beyond +0.08% or -0.08% with bloated Open Interest.',
      'Detect $20M+ liquidation cascade candle within 1-5 minutes.',
      'Enter market order in the opposite direction of liquidations.'
    ],
    exitRulesAr: [
      'الهدف: عودة السعر إلى مستويات VWAP للجلسة (Risk-Reward 1:3).',
      'وقف الخسارة: أبعد نقطة في شمعة التصفية (Wick High/Low).'
    ],
    exitRulesEn: [
      'Target: Reversion to Session VWAP (1:3 R/R).',
      'SL: Strictly beyond the extreme point of the liquidation wick.'
    ],
    recommendedSymbols: ['SOL/USDT', 'ETH/USDT', 'BTC/USDT'],
    activeSignal: {
      symbol: 'SOL/USDT',
      direction: 'BUY',
      entryPrice: 216.50,
      stopLoss: 210.00,
      takeProfit1: 226.00,
      takeProfit2: 235.00,
      rrRatio: 2.8,
      confidence: 88,
      time: 'منذ 20 دقيقة'
    }
  },

  // =========================================================
  // 4. FOREX SPECIFIC STRATEGIES (استراتيجيات خاصة بالعملات الأجنبية)
  // =========================================================
  {
    id: 'forex-central-bank-carry',
    titleAr: 'فروق الفائدة بين البنوك المركزية والـ Carry Trade (Central Bank Rate Differential)',
    titleEn: 'Central Bank Rate Differential & Carry Trade Momentum',
    assetClass: 'FOREX',
    categoryNameAr: 'استراتيجيات العملات الأجنبية (Forex Currencies)',
    categoryNameEn: 'Forex Currencies Strategies',
    badge: 'FOREX CARRY TRADE',
    timeframes: ['1h', '4h', '1d'],
    winRate: 83.5,
    profitFactor: 2.55,
    sharpeRatio: 2.18,
    riskLevel: 'LOW',
    descriptionAr: 'تستثمر في الفارق الهيكلي في معدلات الفائدة الصادرة عن البنوك المركزية (FED, ECB, BOJ, BOE). تجمع بين عوائد الفائدة الإيجابية (Swap Yield) والاتجاه الكلي الممتد للأزواج الرئيسية.',
    descriptionEn: 'Exploits central bank monetary policy divergence (Fed vs BoJ vs ECB). Captures sustained macro currency trends while accruing positive overnight carry interest.',
    keyIndicatorsAr: [
      'Central Bank Policy Interest Rate Spread',
      'COT Institutional Commercial Net Positioning',
      '200-day EMA Macro Trend Filter',
      'Daily Range Volatility Index'
    ],
    keyIndicatorsEn: [
      'Central Bank Policy Interest Rate Spread',
      'COT Institutional Commercial Net Positioning',
      '200-day EMA Macro Trend Filter',
      'Daily Range Volatility Index'
    ],
    entryRulesAr: [
      'وجود اتجاه واضح بفارق فائدة يزيد عن 2.5% لصالح عملة الشراء.',
      'تطابق تقرير COT لسيولة التجار الكبار مع اتجاه الفروقات.',
      'الدخول عند إعادة اختبار المتوسط EMA 50 على الإطار اليومي.'
    ],
    entryRulesEn: [
      'Interest rate differential >= 2.5% favoring the base currency.',
      'COT commercial positioning aligns with long direction.',
      'Enter Buy on Daily EMA 50 pullback retest.'
    ],
    exitRulesAr: [
      'هدف أول: القمة السنوية السابقة.',
      'وقف الخسارة: كسر قاع قاع الإطار اليومي بأكثر من 40 نقطة (Pips).'
    ],
    exitRulesEn: [
      'TP1: Previous 52-week high resistance level.',
      'SL: 40 pips below the key daily swing pivot.'
    ],
    recommendedSymbols: ['USD/JPY', 'EUR/USD', 'GBP/USD'],
    activeSignal: {
      symbol: 'USD/JPY',
      direction: 'BUY',
      entryPrice: 153.20,
      stopLoss: 152.10,
      takeProfit1: 155.00,
      takeProfit2: 157.00,
      rrRatio: 3.4,
      confidence: 89,
      time: 'منذ ساعتين'
    }
  },
  {
    id: 'forex-asian-judas-swing',
    titleAr: 'مسح سيولة الجلسة الآسيوية وحركة يهوذا (Asian Range Sweep & Judas Swing)',
    titleEn: 'Asian Range Sweep & ICT Judas Swing',
    assetClass: 'FOREX',
    categoryNameAr: 'استراتيجيات العملات الأجنبية (Forex Currencies)',
    categoryNameEn: 'Forex Currencies Strategies',
    badge: 'ICT FOREX KILLZONE',
    timeframes: ['5m', '15m'],
    winRate: 85.8,
    profitFactor: 2.75,
    sharpeRatio: 2.35,
    riskLevel: 'MEDIUM',
    descriptionAr: 'استراتيجية ICT كلاسيكية لأزواج العملات (EUR/USD, GBP/USD). ترصد الحركة الوهمية (Judas Swing) التي يفتتح بها صانع السوق الجلسة الأوروبية لإيهام المتداولين بالكسر قبل العودة العنيفة للاتجاه الحقيقي.',
    descriptionEn: 'Classic ICT forex strategy for EUR/USD and GBP/USD. Identifies the artificial Judas Swing trap at London Open that purges Asian session liquidity before accelerating in the true direction.',
    keyIndicatorsAr: [
      'Asian Session Range Box (00:00 - 07:00 GMT)',
      'London Killzone Time Window (07:00 - 10:00 GMT)',
      'Fair Value Gap & Market Structure Shift (MSS)',
      'Optimal Trade Entry (OTE 61.8% - 79%)'
    ],
    keyIndicatorsEn: [
      'Asian Session Range Box (00:00 - 07:00 GMT)',
      'London Killzone Time Window (07:00 - 10:00 GMT)',
      'Fair Value Gap & Market Structure Shift (MSS)',
      'Optimal Trade Entry (OTE 61.8% - 79%)'
    ],
    entryRulesAr: [
      'تحديد نطاق قمة وقاع الجلسة الآسيوية.',
      'رصد اختراق وهمي (Judas Swing) بقيمة 10-20 Pips خارج النطاق خلال London Killzone.',
      'تكون تغيير الهيكل (MSS) وإعادة الاختبار على مستوى OTE 70.5%.'
    ],
    entryRulesEn: [
      'Define Asian Session High/Low boundaries.',
      'Observe 10-20 pip Judas Swing false breakout during London Killzone window.',
      'Enter Limit order on M5 Market Structure Shift (MSS) and OTE 70.5% FVG retest.'
    ],
    exitRulesAr: [
      'هدف أول: الطرف المقابل لنطاق الجلسة الآسيوية.',
      'وقف الخسارة: أبعد نقطة بـ 5 pips خلف قمة/قاع حركة Judas.'
    ],
    exitRulesEn: [
      'TP1: Opposite boundary of the Asian Range.',
      'SL: 5 pips beyond the extreme tip of the Judas Swing wick.'
    ],
    recommendedSymbols: ['EUR/USD', 'GBP/USD'],
    activeSignal: {
      symbol: 'EUR/USD',
      direction: 'SELL',
      entryPrice: 1.0885,
      stopLoss: 1.0910,
      takeProfit1: 1.0830,
      takeProfit2: 1.0790,
      rrRatio: 3.8,
      confidence: 91,
      time: 'الآن (مباشر)'
    }
  }
];
