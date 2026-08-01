import React from 'react';
import { EconomicEvent } from '../types';
import { MOCK_ECONOMIC_EVENTS } from '../data/mockMarketData';
import { Calendar, X, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface EconomicCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'ar' | 'en';
}

export const EconomicCalendarModal: React.FC<EconomicCalendarModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-4 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-cyan-400" />
          <div>
            <h2 className="text-lg font-bold text-slate-100">
              {lang === 'ar' ? 'التقويم الاقتصادي الكلي (Macroeconomic Calendar)' : 'Economic Calendar'}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === 'ar' ? 'الأحداث المؤثرة على أسواق التداول اليوم' : 'Market moving macroeconomic indicators today'}
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-800/80 border-t border-slate-800 pt-2">
          {MOCK_ECONOMIC_EVENTS.map((item) => (
            <div key={item.id} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono text-cyan-300 font-bold bg-slate-950 px-2 py-1 rounded border border-slate-800">
                  {item.time}
                </span>
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold font-mono">
                  {item.country}
                </span>
                <span className="font-semibold text-slate-200">
                  {lang === 'ar' ? item.eventAr : item.event}
                </span>
              </div>

              <div className="flex items-center gap-4 font-mono">
                <span className="text-slate-400">Fcst: {item.forecast}</span>
                <span className="text-emerald-400 font-bold">Act: {item.actual || '-'}</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                  {item.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
