import React, { useState, useMemo } from 'react';
import { SymbolInfo, ForecastBreakdown } from '../types';
import { calculatePositionRisk } from '../utils/quantEngine';
import {
  ShieldCheck,
  Calculator,
  Percent,
  TrendingDown,
  DollarSign,
  PieChart,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface RiskCalculatorPanelProps {
  selectedSymbol: SymbolInfo;
  forecast: ForecastBreakdown;
  lang: 'ar' | 'en';
}

export const RiskCalculatorPanel: React.FC<RiskCalculatorPanelProps> = ({
  selectedSymbol,
  forecast,
  lang,
}) => {
  const [accountBalance, setAccountBalance] = useState<number>(10000);
  const [riskPercent, setRiskPercent] = useState<number>(2);
  const [entryPrice, setEntryPrice] = useState<number>(forecast.optimalEntry);
  const [stopLossPrice, setStopLossPrice] = useState<number>(forecast.stopLoss);
  const [takeProfitPrice, setTakeProfitPrice] = useState<number>(forecast.takeProfit3);

  const riskCalc = useMemo(() => {
    return calculatePositionRisk(accountBalance, riskPercent, entryPrice, stopLossPrice, takeProfitPrice);
  }, [accountBalance, riskPercent, entryPrice, stopLossPrice, takeProfitPrice]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          {lang === 'ar' ? 'حاسبة ومحرك إدارة المخاطر الكمية (Risk Management Engine)' : 'Quantitative Risk Calculator'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {lang === 'ar'
            ? 'حساب دقيق لحجم العقد، معيار كيلي (Kelly Criterion)، القيمة المعرضة للمخاطر (VaR)، والمخاطرة مقابل العائد'
            : 'Calculate optimal position size, Kelly Criterion, Value at Risk (VaR), and expected value'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Parameters Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Calculator className="w-4 h-4 text-indigo-400" />
            {lang === 'ar' ? 'متغيرات الحساب:' : 'Input Parameters:'}
          </h3>

          {/* Account Balance */}
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">
              {lang === 'ar' ? 'رأس المال الإجمالي ($):' : 'Total Account Balance ($):'}
            </label>
            <input
              type="number"
              value={accountBalance}
              onChange={(e) => setAccountBalance(Number(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Risk Percentage */}
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">
              {lang === 'ar' ? 'نسبة المخاطرة لكل صفقة (%):' : 'Risk Percentage per Trade (%):'}
            </label>
            <input
              type="number"
              step="0.5"
              value={riskPercent}
              onChange={(e) => setRiskPercent(Number(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Entry Price */}
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">
              {lang === 'ar' ? 'سعر الدخول ($):' : 'Entry Price ($):'}
            </label>
            <input
              type="number"
              value={entryPrice}
              onChange={(e) => setEntryPrice(Number(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Stop Loss Price */}
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">
              {lang === 'ar' ? 'سعر وقف الخسارة ($):' : 'Stop Loss Price ($):'}
            </label>
            <input
              type="number"
              value={stopLossPrice}
              onChange={(e) => setStopLossPrice(Number(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-rose-400 focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Take Profit Price */}
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">
              {lang === 'ar' ? 'سعر الهدف ($):' : 'Take Profit Price ($):'}
            </label>
            <input
              type="number"
              value={takeProfitPrice}
              onChange={(e) => setTakeProfitPrice(Number(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Calculated Results Output Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Position Size */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">
              {lang === 'ar' ? 'حجم الصفقة الموصى به (Position Size):' : 'Recommended Position Size:'}
            </span>
            <div className="text-2xl font-black text-indigo-300 font-mono">
              {riskCalc.calculatedPositionSize} {selectedSymbol.symbol.split('/')[0]}
            </div>
            <p className="text-[11px] text-slate-500">
              {lang === 'ar' ? 'الحجم الدقيق المحسوب لمنع تجاوز نسبة المخاطرة' : 'Exact position size matching risk limit'}
            </p>
          </div>

          {/* Risk Amount vs Reward */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">
              {lang === 'ar' ? 'المخاطرة مقابل العائد المتوقع:' : 'Risk vs Potential Reward:'}
            </span>
            <div className="flex items-center justify-between font-mono">
              <span className="text-lg font-bold text-rose-400">-${riskCalc.riskAmount}</span>
              <span className="text-slate-500">→</span>
              <span className="text-lg font-bold text-emerald-400">+${riskCalc.potentialReward}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              Risk/Reward Ratio: <span className="text-emerald-400 font-bold">1 : {riskCalc.riskRewardRatio}</span>
            </p>
          </div>

          {/* Kelly Criterion */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">
              {lang === 'ar' ? 'معيار كيلي للحجم الأمثل (Kelly Criterion):' : 'Kelly Criterion Optimal Allocation:'}
            </span>
            <div className="text-2xl font-black text-amber-400 font-mono">
              {riskCalc.kellyCriterionPercentage}%
            </div>
            <p className="text-[11px] text-slate-500">
              {lang === 'ar' ? 'أقصى نسبة آمنة لمنع إفلاس المحفظة' : 'Optimal sizing formula for capital growth'}
            </p>
          </div>

          {/* Value at Risk (VaR) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">
              {lang === 'ar' ? 'القيمة المعرضة للمخاطر 95% (VaR):' : 'Value at Risk (VaR 95%):'}
            </span>
            <div className="text-2xl font-black text-cyan-400 font-mono">
              ${riskCalc.valueAtRiskVaR}
            </div>
            <p className="text-[11px] text-slate-500">
              {lang === 'ar' ? 'الخسارة القصوى المتوقعة تحت الظروف العادية' : 'Maximum expected statistical drawdown'}
            </p>
          </div>

          {/* Expected Value */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2 col-span-1 md:col-span-2">
            <span className="text-xs text-slate-400 block">
              {lang === 'ar' ? 'القيمة الرياضية المتوقعة للصفقة (Expected Value):' : 'Mathematical Expected Value (EV):'}
            </span>
            <div className="text-2xl font-black text-emerald-400 font-mono">
              +${riskCalc.expectedValue}
            </div>
            <p className="text-[11px] text-slate-300">
              {lang === 'ar'
                ? 'القيمة المتوقعة إيجابية مما يعني أن هذه الاستراتيجية توفر ربحية طويلة المدى (Positive Expectancy Edge).'
                : 'Positive expected value indicates long-term statistical profitability.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
