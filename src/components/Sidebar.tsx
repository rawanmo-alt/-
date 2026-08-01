import React from 'react';
import {
  LayoutDashboard,
  CandlestickChart,
  BrainCircuit,
  ScanEye,
  Newspaper,
  Bot,
  ShieldCheck,
  History,
  Briefcase,
  BellRing,
  Server,
  Sliders,
  Compass
} from 'lucide-react';

export type NavTab =
  | 'dashboard'
  | 'strategies'
  | 'settings'
  | 'mt5'
  | 'chart'
  | 'signals'
  | 'scanner'
  | 'news'
  | 'assistant'
  | 'risk'
  | 'backtest'
  | 'portfolio'
  | 'alerts'
  | 'admin';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  lang: 'ar' | 'en';
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, lang }) => {
  const navItems: { id: NavTab; labelAr: string; labelEn: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'strategies', labelAr: 'استراتيجيات الذهب والأسهم', labelEn: 'Strategies Hub (Gold & Stocks)', icon: Compass },
    { id: 'settings', labelAr: 'إعدادات مصادر البيانات & API', labelEn: 'Data Sources & API Settings', icon: Sliders },
    { id: 'mt5', labelAr: 'ربط MetaTrader 5 (MT5)', labelEn: 'MetaTrader 5 Integration', icon: Server },
    { id: 'chart', labelAr: 'الرسم البياني', labelEn: 'Trading Chart', icon: CandlestickChart },
    { id: 'signals', labelAr: 'تنبؤات AI (10 نماذج)', labelEn: 'AI Forecasts (10 Models)', icon: BrainCircuit },
    { id: 'scanner', labelAr: 'الماسح الذكي SMC/ICT', labelEn: 'AI Scanner & SMC', icon: ScanEye },
    { id: 'news', labelAr: 'الأخبار والمشاعر', labelEn: 'News & Sentiment', icon: Newspaper },
    { id: 'assistant', labelAr: 'المساعد الذكي', labelEn: 'AI Assistant', icon: Bot },
    { id: 'risk', labelAr: 'حاسبة المخاطر', labelEn: 'Risk Calculator', icon: ShieldCheck },
    { id: 'backtest', labelAr: 'اختبار الاستراتيجية', labelEn: 'Backtesting Sandbox', icon: History },
    { id: 'portfolio', labelAr: 'المحفظة والمراقبة', labelEn: 'Watchlist & Portfolio', icon: Briefcase },
    { id: 'alerts', labelAr: 'التنبيهات الذكية', labelEn: 'Smart Alerts', icon: BellRing },
    { id: 'admin', labelAr: 'صحة النظام والمدير', labelEn: 'System & Admin', icon: Server },
  ];

  return (
    <aside className="w-16 lg:w-64 bg-slate-900 border-l border-slate-800 flex flex-col justify-between shrink-0 select-none z-30" id="main-sidebar">
      <div className="py-3 px-2 lg:px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition font-medium text-xs text-right ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
              title={lang === 'ar' ? item.labelAr : item.labelEn}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span className="hidden lg:inline truncate">
                {lang === 'ar' ? item.labelAr : item.labelEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Model Engine Status Indicator */}
      <div className="p-3 m-2 hidden lg:block rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
          <span>{lang === 'ar' ? 'حالة النماذج (AutoML):' : 'AutoML Engine:'}</span>
          <span className="text-emerald-400 font-bold">100% Active</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full w-full"></div>
        </div>
        <div className="text-[10px] text-slate-500 mt-1">
          {lang === 'ar' ? '10/10 نماذج متزامنة لحظياً' : '10/10 Models synced live'}
        </div>
      </div>
    </aside>
  );
};
