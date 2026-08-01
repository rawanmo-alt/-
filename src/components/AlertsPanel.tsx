import React, { useState } from 'react';
import { SmartAlert, SymbolInfo } from '../types';
import { MOCK_ALERTS } from '../data/mockMarketData';
import {
  BellRing,
  Plus,
  Trash2,
  Send,
  Mail,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';

interface AlertsPanelProps {
  symbols: SymbolInfo[];
  lang: 'ar' | 'en';
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ symbols, lang }) => {
  const [alerts, setAlerts] = useState<SmartAlert[]>(MOCK_ALERTS);
  const [symbol, setSymbol] = useState(symbols[0]?.symbol || 'BTC/USDT');
  const [condition, setCondition] = useState<SmartAlert['condition']>('PRICE_ABOVE');
  const [targetValue, setTargetValue] = useState('96000');

  const handleAddAlert = () => {
    const newAlert: SmartAlert = {
      id: `alt-${Date.now()}`,
      symbol,
      condition,
      targetValue,
      channels: ['TELEGRAM', 'PUSH'],
      active: true,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAlerts([newAlert, ...alerts]);
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
          <BellRing className="w-6 h-6 text-cyan-400" />
          {lang === 'ar' ? 'محرك التنبيهات الذكية اللحظية (Smart Alerts Engine)' : 'Smart Alerts Engine'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {lang === 'ar'
            ? 'تنبيهات فورية عند تحقق شروط السعر أو صدور إشارات AI أو اكتمال أنماط SMC عبر Telegram, Email, Discord, Push'
            : 'Instant multi-channel alerts for price thresholds, AI signals & SMC pattern triggers'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Alert Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-400" />
            {lang === 'ar' ? 'إنشاء تنبيه جديد:' : 'Create New Alert:'}
          </h3>

          <div>
            <label className="text-xs text-slate-400 block mb-1">{lang === 'ar' ? 'الرمز:' : 'Symbol:'}</label>
            <select
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
            >
              {symbols.map((s) => (
                <option key={s.id} value={s.symbol}>
                  {s.symbol} (${s.price})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">{lang === 'ar' ? 'شرط التنبيه:' : 'Trigger Condition:'}</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
            >
              <option value="PRICE_ABOVE">السعر أعلى من (Price Above)</option>
              <option value="PRICE_BELOW">السعر أدنى من (Price Below)</option>
              <option value="AI_SIGNAL_BUY">إشارة شراء جديدة من AI</option>
              <option value="AI_SIGNAL_SELL">إشارة بيع جديدة من AI</option>
              <option value="PATTERN_DETECTED">اكتشاف نموذج SMC/ICT</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">{lang === 'ar' ? 'القيمة / الهدف:' : 'Target Value:'}</label>
            <input
              type="text"
              value={targetValue}
              onChange={(e) => setTargetValue(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200"
            />
          </div>

          <button
            onClick={handleAddAlert}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-lg shadow-indigo-600/20"
          >
            {lang === 'ar' ? 'تفعيل التنبيه الآن' : 'Set Smart Alert'}
          </button>
        </div>

        {/* Active Alerts List */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200">
            {lang === 'ar' ? 'التنبيهات المفعّلة حالياً:' : 'Active Smart Alerts:'}
          </h3>

          <div className="space-y-3">
            {alerts.map((alt) => (
              <div
                key={alt.id}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-100 font-mono">{alt.symbol}</span>
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px]">
                      {alt.condition}
                    </span>
                  </div>
                  <div className="text-slate-400 font-mono mt-1">
                    Target: <span className="text-emerald-400 font-bold">{alt.targetValue}</span> | Channels: {alt.channels.join(', ')}
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteAlert(alt.id)}
                  className="p-2 text-slate-500 hover:text-rose-400 transition"
                  title="Delete Alert"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
