import React, { useState, useEffect } from 'react';
import {
  Sliders,
  Server,
  Key,
  ShieldCheck,
  CheckCircle2,
  RefreshCcw,
  Zap,
  Lock,
  Radio,
  Building2,
  Database,
  Globe,
  Cpu,
  Save,
  Activity,
  AlertCircle,
  ExternalLink,
  Info
} from 'lucide-react';

interface SettingsPanelProps {
  lang: 'ar' | 'en';
}

type ProviderType = 'MT5' | 'BINANCE' | 'BYBIT' | 'POLYGON' | 'FMP' | 'IBKR' | 'YAHOO';

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ lang }) => {
  const [activeProvider, setActiveProvider] = useState<ProviderType>('MT5');

  // MT5 credentials
  const [mt5Login, setMt5Login] = useState('5508523');
  const [mt5Password, setMt5Password] = useState('Mama1122@');
  const [mt5Server, setMt5Server] = useState('Headway-Demo');

  // Binance API
  const [binanceKey, setBinanceKey] = useState('');
  const [binanceSecret, setBinanceSecret] = useState('');
  const [binanceTestnet, setBinanceTestnet] = useState(false);

  // Bybit API
  const [bybitKey, setBybitKey] = useState('');
  const [bybitSecret, setBybitSecret] = useState('');

  // Polygon.io API
  const [polygonKey, setPolygonKey] = useState('');

  // FinancialModelingPrep API
  const [fmpKey, setFmpKey] = useState('');

  // Interactive Brokers
  const [ibkrHost, setIbkrHost] = useState('127.0.0.1');
  const [ibkrPort, setIbkrPort] = useState('7497');

  // Action states
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
    pingMs?: number;
    details?: any;
  } | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Fetch initial config from backend
  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings/datasource');
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.config) {
          const cfg = data.config;
          if (cfg.activeProvider) setActiveProvider(cfg.activeProvider);
          if (cfg.mt5) {
            setMt5Login(cfg.mt5.login || '5508523');
            setMt5Password(cfg.mt5.password || 'Mama1122@');
            setMt5Server(cfg.mt5.server || 'Headway-Demo');
          }
          if (cfg.binance) {
            setBinanceKey(cfg.binance.apiKey || '');
            setBinanceSecret(cfg.binance.apiSecret || '');
            setBinanceTestnet(!!cfg.binance.testnet);
          }
          if (cfg.bybit) {
            setBybitKey(cfg.bybit.apiKey || '');
            setBybitSecret(cfg.bybit.apiSecret || '');
          }
          if (cfg.polygon) setPolygonKey(cfg.polygon.apiKey || '');
          if (cfg.fmp) setFmpKey(cfg.fmp.apiKey || '');
          if (cfg.ibkr) {
            setIbkrHost(cfg.ibkr.host || '127.0.0.1');
            setIbkrPort(String(cfg.ibkr.port || 7497));
          }
        }
      }
    } catch (e) {
      console.error('Error fetching settings:', e);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Handle Save
  const handleSaveSettings = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const payload = {
        activeProvider,
        mt5: {
          login: mt5Login,
          password: mt5Password,
          server: mt5Server,
        },
        binance: {
          apiKey: binanceKey,
          apiSecret: binanceSecret,
          testnet: binanceTestnet,
        },
        bybit: {
          apiKey: bybitKey,
          apiSecret: bybitSecret,
        },
        polygon: {
          apiKey: polygonKey,
        },
        fmp: {
          apiKey: fmpKey,
        },
        ibkr: {
          host: ibkrHost,
          port: Number(ibkrPort),
        },
      };

      const res = await fetch('/api/settings/datasource', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setSaveMessage(
          lang === 'ar'
            ? 'تم حفظ وتشفير إعدادات مصدر البيانات بنجاح! يتم الآن توجيه البيانات عبر المصدر المختار.'
            : 'Data source configuration saved & encrypted successfully! Platform is now connected.'
        );
      } else {
        setSaveMessage(lang === 'ar' ? 'حدث خطأ أثناء الحفظ.' : 'Error saving settings.');
      }
    } catch (e) {
      console.error(e);
      setSaveMessage(lang === 'ar' ? 'فشل الاتصال بالخادم.' : 'Failed to reach server.');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle Test Connection
  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);

    let credentials: any = {};
    if (activeProvider === 'MT5') {
      credentials = { login: mt5Login, password: mt5Password, server: mt5Server };
    } else if (activeProvider === 'BINANCE') {
      credentials = { apiKey: binanceKey, apiSecret: binanceSecret };
    } else if (activeProvider === 'BYBIT') {
      credentials = { apiKey: bybitKey, apiSecret: bybitSecret };
    } else if (activeProvider === 'POLYGON') {
      credentials = { apiKey: polygonKey };
    }

    try {
      const res = await fetch('/api/settings/test-connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: activeProvider,
          credentials,
        }),
      });

      const data = await res.json();
      setTestResult(data);
    } catch (e) {
      console.error(e);
      setTestResult({
        success: false,
        message: lang === 'ar' ? 'تعذر الوصول إلى مزود البيانات.' : 'Unable to connect to data provider endpoint.',
      });
    } finally {
      setIsTesting(false);
    }
  };

  const providersList = [
    {
      id: 'MT5' as ProviderType,
      name: 'MetaTrader 5 (Headway / Multi-Broker)',
      badge: 'FOREX & METALS & STOCKS',
      descAr: 'اتصال مباشر عبر خادم MT5 Terminal وقراءة الأسعار والشموع واللوت والتنفيذ.',
      descEn: 'Direct MetaTrader 5 terminal IPC bridge for live prices, candles & order execution.',
      icon: Server,
      color: 'from-emerald-600 to-cyan-500',
    },
    {
      id: 'BINANCE' as ProviderType,
      name: 'Binance (Spot & Futures)',
      badge: 'CRYPTO SPOT & FUTURES',
      descAr: 'ربط مباشر ببيانات Binance REST & WebSockets الحية لأسواق الكريبتو.',
      descEn: 'Official Binance REST & WebSocket API stream for high-frequency crypto feeds.',
      icon: Database,
      color: 'from-amber-500 to-orange-600',
    },
    {
      id: 'BYBIT' as ProviderType,
      name: 'Bybit Unified V5',
      badge: 'CRYPTO DERIVATIVES',
      descAr: 'بيانات Bybit للربط المباشر مع عقود المتقاطعات والمشتقات المالية.',
      descEn: 'Bybit Unified Account V5 market data stream for crypto derivatives & spot.',
      icon: Cpu,
      color: 'from-yellow-500 to-amber-600',
    },
    {
      id: 'POLYGON' as ProviderType,
      name: 'Polygon.io Financial Data',
      badge: 'US STOCKS & OPTIONS & FOREX',
      descAr: 'مصدر مؤسسي للأسهم الأمريكية والعقود الخيارات والأسواق العالمية.',
      descEn: 'Institutional ultra-low latency feed for US Stocks, Options & Forex.',
      icon: Globe,
      color: 'from-indigo-600 to-purple-600',
    },
    {
      id: 'FMP' as ProviderType,
      name: 'Financial Modeling Prep',
      badge: 'GLOBAL STOCKS & FUNDAMENTALS',
      descAr: 'بيانات الميزانيات، القوائم المالية، والأسهم العالمية اللحظية.',
      descEn: 'Real-time equity quotes, financial statements & SEC filings.',
      icon: Building2,
      color: 'from-blue-600 to-cyan-600',
    },
    {
      id: 'IBKR' as ProviderType,
      name: 'Interactive Brokers TWS API',
      badge: 'GLOBAL MULTI-ASSET',
      descAr: 'اتصال مباشر عبر بوابة Trader Workstation للأسهم والمستقبليات.',
      descEn: 'TWS API gateway for direct market access across global exchanges.',
      icon: ShieldCheck,
      color: 'from-slate-700 to-slate-900',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                <Sliders className="w-6 h-6" />
              </span>
              <div>
                <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
                  {lang === 'ar' ? 'إعدادات مصادر البيانات والربط البرمجي (Data Sources & API)' : 'Data Source & API Provider Settings'}
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold border border-cyan-500/30 flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    <span>{lang === 'ar' ? 'مشفّر بآمان (AES-256)' : 'AES-256 Encrypted'}</span>
                  </span>
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'اختر وسيطك المفضّل (MetaTrader 5, Binance, Bybit...) وأدخل مفاتيح API الخاصة بك. يمكنك التبديل واختبار الاتصال في أي وقت دون تعديل الكود.'
                    : 'Select your active data broker, enter API credentials, test connection latency, and switch dynamic providers seamlessly without code changes.'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
            <div>
              <div className="text-[10px] text-slate-400 font-medium">{lang === 'ar' ? 'المصدر النشط حالياً:' : 'Active Data Provider:'}</div>
              <div className="text-sm font-black text-emerald-400 font-mono flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
                <span>{activeProvider}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form & Provider Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Data Provider Selector */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400" />
            {lang === 'ar' ? '1. اختر مزود/مصدر البيانات النشط:' : '1. Select Active Data Provider:'}
          </h3>

          <div className="space-y-3">
            {providersList.map((prov) => {
              const isSelected = activeProvider === prov.id;
              const Icon = prov.icon;
              return (
                <div
                  key={prov.id}
                  onClick={() => setActiveProvider(prov.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition relative overflow-hidden ${
                    isSelected
                      ? 'bg-slate-800/90 border-cyan-500 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/40'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`p-2 rounded-lg bg-gradient-to-br ${prov.color} text-white shadow`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs font-black text-slate-100 flex items-center gap-2">
                          <span>{prov.name}</span>
                          {isSelected && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold border border-emerald-500/30">
                              ACTIVE
                            </span>
                          )}
                        </div>
                        <span className="text-[9px] text-cyan-300 font-mono font-bold block mt-0.5">
                          {prov.badge}
                        </span>
                      </div>
                    </div>

                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-cyan-400 bg-cyan-400/20' : 'border-slate-700'}`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-cyan-400" />}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">
                    {lang === 'ar' ? prov.descAr : prov.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Credentials Input & Dynamic Configuration */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Key className="w-4 h-4 text-amber-400" />
                {lang === 'ar' ? `2. إدخال بيانات واعتمادات المصدر (${activeProvider}):` : `2. Configure Credentials for (${activeProvider}):`}
              </h3>

              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Encrypted via Server Bridge</span>
              </span>
            </div>

            {/* FORM FOR METATRADER 5 */}
            {activeProvider === 'MT5' && (
              <div className="space-y-4 text-xs animate-fadeIn">
                <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-slate-300 space-y-1">
                  <div className="font-bold text-indigo-300 flex items-center gap-1.5">
                    <Info className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'معلومات سيرفر MetaTrader 5' : 'MetaTrader 5 Connection Info'}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {lang === 'ar'
                      ? 'يتم الاتصال مباشرة بخادم Headway-Demo أو أي وسيط MT5 لقراءة الأسعار، الشموع والصفقات تنفيذ الأوامر.'
                      : 'Connect directly to Headway-Demo or any broker server for real-time rates, candles, and order routing.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1 font-medium">{lang === 'ar' ? 'رقم حساب MT5 (Login ID):' : 'MT5 Account Login:'}</label>
                    <input
                      type="text"
                      value={mt5Login}
                      onChange={(e) => setMt5Login(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1 font-medium">{lang === 'ar' ? 'اسم خادم الوسيط (Server Name):' : 'Broker Server Name:'}</label>
                    <input
                      type="text"
                      value={mt5Server}
                      onChange={(e) => setMt5Server(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-medium">{lang === 'ar' ? 'كلمة مرور المتداول (Trader Password):' : 'Trader Password:'}</label>
                  <input
                    type="password"
                    value={mt5Password}
                    onChange={(e) => setMt5Password(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            )}

            {/* FORM FOR BINANCE */}
            {activeProvider === 'BINANCE' && (
              <div className="space-y-4 text-xs animate-fadeIn">
                <div>
                  <label className="text-slate-400 block mb-1 font-medium">Binance API Key:</label>
                  <input
                    type="text"
                    placeholder="e.g. vmPU2y499v32... (Optional for public streams)"
                    value={binanceKey}
                    onChange={(e) => setBinanceKey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-medium">Binance Secret Key:</label>
                  <input
                    type="password"
                    placeholder="••••••••••••••••••••••••"
                    value={binanceSecret}
                    onChange={(e) => setBinanceSecret(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="binanceTestnet"
                    checked={binanceTestnet}
                    onChange={(e) => setBinanceTestnet(e.target.checked)}
                    className="rounded bg-slate-950 border-slate-800 text-amber-500 focus:ring-0"
                  />
                  <label htmlFor="binanceTestnet" className="text-slate-300 font-medium">
                    {lang === 'ar' ? 'استخدام بيئة الاختبا والسيناريو (Binance Testnet)' : 'Use Binance Testnet Environment'}
                  </label>
                </div>
              </div>
            )}

            {/* FORM FOR BYBIT */}
            {activeProvider === 'BYBIT' && (
              <div className="space-y-4 text-xs animate-fadeIn">
                <div>
                  <label className="text-slate-400 block mb-1 font-medium">Bybit API Key:</label>
                  <input
                    type="text"
                    placeholder="e.g. b8c92f... "
                    value={bybitKey}
                    onChange={(e) => setBybitKey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-medium">Bybit API Secret:</label>
                  <input
                    type="password"
                    placeholder="••••••••••••••••••••••••"
                    value={bybitSecret}
                    onChange={(e) => setBybitSecret(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            )}

            {/* FORM FOR POLYGON.IO */}
            {activeProvider === 'POLYGON' && (
              <div className="space-y-4 text-xs animate-fadeIn">
                <div>
                  <label className="text-slate-400 block mb-1 font-medium">Polygon.io API Key:</label>
                  <input
                    type="text"
                    placeholder="e.g. poly_key_..."
                    value={polygonKey}
                    onChange={(e) => setPolygonKey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* FORM FOR FMP */}
            {activeProvider === 'FMP' && (
              <div className="space-y-4 text-xs animate-fadeIn">
                <div>
                  <label className="text-slate-400 block mb-1 font-medium">Financial Modeling Prep API Key:</label>
                  <input
                    type="text"
                    placeholder="e.g. fmp_key_..."
                    value={fmpKey}
                    onChange={(e) => setFmpKey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            {/* FORM FOR INTERACTIVE BROKERS */}
            {activeProvider === 'IBKR' && (
              <div className="space-y-4 text-xs animate-fadeIn">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1 font-medium">TWS Host IP:</label>
                    <input
                      type="text"
                      value={ibkrHost}
                      onChange={(e) => setIbkrHost(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-medium">TWS Port:</label>
                    <input
                      type="text"
                      value={ibkrPort}
                      onChange={(e) => setIbkrPort(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TEST CONNECTION RESULT PANEL */}
            {testResult && (
              <div
                className={`p-4 rounded-xl border text-xs font-mono space-y-2 animate-fadeIn ${
                  testResult.success
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span className="flex items-center gap-1.5">
                    {testResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
                    <span>{testResult.message}</span>
                  </span>
                  {testResult.pingMs !== undefined && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">
                      Ping: {testResult.pingMs} ms
                    </span>
                  )}
                </div>
              </div>
            )}

            {saveMessage && (
              <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-xs text-cyan-300 font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{saveMessage}</span>
              </div>
            )}
          </div>

          {/* Action Buttons: Test Connection & Save Configuration */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={isTesting}
              className="w-full sm:w-1/2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 transition border border-cyan-500/30 disabled:opacity-50"
            >
              <RefreshCcw className={`w-4 h-4 ${isTesting ? 'animate-spin text-cyan-400' : ''}`} />
              <span>
                {isTesting
                  ? lang === 'ar'
                    ? 'جاري اختبار الاتصال...'
                    : 'Testing Connection...'
                  : lang === 'ar'
                  ? 'اختبار الاتصال (Test Connection)'
                  : 'Test Connection'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={isSaving}
              className="w-full sm:w-1/2 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 hover:opacity-95 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-600/20 disabled:opacity-50"
            >
              <Save className={`w-4 h-4 ${isSaving ? 'animate-pulse' : ''}`} />
              <span>
                {isSaving
                  ? lang === 'ar'
                    ? 'جاري التشفير والحفظ...'
                    : 'Saving & Encrypting...'
                  : lang === 'ar'
                  ? 'حفظ وتفعيل الإعدادات'
                  : 'Save & Activate Provider'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
