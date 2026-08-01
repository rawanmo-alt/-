import React from 'react';
import {
  Server,
  Activity,
  Cpu,
  Database,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Users,
  HardDrive
} from 'lucide-react';

interface AdminPanelProps {
  lang: 'ar' | 'en';
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ lang }) => {
  const services = [
    { name: 'FastAPI / Node Express AI Proxy', status: 'ONLINE', latency: '24ms', uptime: '99.98%' },
    { name: 'Gemini 3.6 Flash Inference Service', status: 'ONLINE', latency: '180ms', uptime: '99.95%' },
    { name: 'TimescaleDB Financial Time-Series', status: 'ONLINE', latency: '8ms', uptime: '100%' },
    { name: 'Redis Real-Time Market Cache', status: 'ONLINE', latency: '2ms', uptime: '100%' },
    { name: 'WebSocket Live Tick Feed', status: 'ONLINE', latency: '12ms', uptime: '99.99%' },
    { name: 'SMC / ICT Pattern Detection Engine', status: 'ONLINE', latency: '45ms', uptime: '99.90%' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
          <Server className="w-6 h-6 text-indigo-400" />
          {lang === 'ar' ? 'لوحة مراقبة البنية السحابية وصحة الخوادم (Cloud Infrastructure & System Metrics)' : 'System Health & Cloud Infrastructure'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {lang === 'ar'
            ? 'مراقبة حية لأداء الخدمات الدقيقة (Microservices)، خوادم قواعد البيانات، ودقة نماذج الذكاء الاصطناعي'
            : 'Live operational health of microservices, database clusters, and AI model telemetry'}
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
          <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'حالة النظام الإجمالية:' : 'Overall System Status:'}</span>
          <div className="text-lg font-black text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>100% Operational</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
          <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'استهلاك المعالج (CPU Load):' : 'CPU Load:'}</span>
          <div className="text-2xl font-black text-indigo-300 font-mono">14.2%</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
          <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'الذاكرة العشوائية (RAM):' : 'RAM Usage:'}</span>
          <div className="text-2xl font-black text-cyan-400 font-mono">4.1 / 16 GB</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
          <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'متوسط دقة النماذج (AutoML):' : 'AutoML Accuracy:'}</span>
          <div className="text-2xl font-black text-amber-400 font-mono">89.4%</div>
        </div>
      </div>

      {/* Services List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-200">
          {lang === 'ar' ? 'حالة الخدمات الدقيقة (Microservices Telemetry):' : 'Microservices Telemetry Status:'}
        </h3>

        <div className="divide-y divide-slate-800/80">
          {services.map((s, i) => (
            <div key={i} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-bold text-slate-200">{s.name}</span>
              </div>
              <div className="flex items-center gap-6 font-mono text-slate-400">
                <span>Latency: {s.latency}</span>
                <span>Uptime: {s.uptime}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                  {s.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
