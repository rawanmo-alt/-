import React, { useState, useEffect } from 'react';
import {
  Server,
  Activity,
  CheckCircle2,
  AlertCircle,
  RefreshCcw,
  Zap,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Play,
  XCircle,
  Layers,
  Cpu,
  Lock,
  UserCheck,
  Radio,
  BarChart3,
  SlidersHorizontal,
  Plus
} from 'lucide-react';

interface MT5AccountState {
  connected: boolean;
  login: number;
  server: string;
  accountName: string;
  currency: string;
  leverage: string;
  balance: number;
  equity: number;
  margin: number;
  freeMargin: number;
  marginLevel: number;
  pingMs: number;
  lastSync: string;
}

interface MT5Position {
  ticket: number;
  symbol: string;
  type: 'BUY' | 'SELL';
  volume: number;
  openPrice: number;
  currentPrice: number;
  sl?: number;
  tp?: number;
  swap: number;
  profit: number;
  openTime: string;
}

interface MT5PanelProps {
  lang: 'ar' | 'en';
}

export const MT5Panel: React.FC<MT5PanelProps> = ({ lang }) => {
  const [account, setAccount] = useState<MT5AccountState>({
    connected: true,
    login: 5508523,
    server: 'Headway-Demo',
    accountName: 'Headway Demo Trader',
    currency: 'USD',
    leverage: '1:500',
    balance: 10000.0,
    equity: 10482.50,
    margin: 320.0,
    freeMargin: 10162.50,
    marginLevel: 3275.78,
    pingMs: 18,
    lastSync: new Date().toISOString(),
  });

  const [positions, setPositions] = useState<MT5Position[]>([]);
  const [loginInput, setLoginInput] = useState('5508523');
  const [passwordInput, setPasswordInput] = useState('Mama1122@');
  const [serverInput, setServerInput] = useState('Headway-Demo');
  const [isConnecting, setIsConnecting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // New order state
  const [newOrderSymbol, setNewOrderSymbol] = useState('XAUUSD');
  const [newOrderType, setNewOrderType] = useState<'BUY' | 'SELL'>('BUY');
  const [newOrderVolume, setNewOrderVolume] = useState('0.10');
  const [isExecutingOrder, setIsExecutingOrder] = useState(false);

  // Live ticks state
  const [liveTick, setLiveTick] = useState<{
    bid: number;
    ask: number;
    spread: number;
    volume: number;
  }>({
    bid: 2748.50,
    ask: 2748.75,
    spread: 0.25,
    volume: 2150,
  });

  // Fetch account data and positions from server backend /api/mt5/*
  const fetchMt5Data = async () => {
    try {
      const [accRes, posRes, tickRes] = await Promise.all([
        fetch('/api/mt5/account'),
        fetch('/api/mt5/positions'),
        fetch(`/api/mt5/ticks?symbol=${newOrderSymbol}`),
      ]);

      if (accRes.ok) {
        const accData = await accRes.json();
        if (accData.success) setAccount(accData.account);
      }

      if (posRes.ok) {
        const posData = await posRes.json();
        if (posData.success) setPositions(posData.positions);
      }

      if (tickRes.ok) {
        const tickData = await tickRes.json();
        if (tickData.success && tickData.tick) setLiveTick(tickData.tick);
      }
    } catch (e) {
      console.error('MT5 Sync error:', e);
    }
  };

  useEffect(() => {
    fetchMt5Data();
    const interval = setInterval(fetchMt5Data, 3000);
    return () => clearInterval(interval);
  }, [newOrderSymbol]);

  // Connect to MetaTrader 5 Account
  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/mt5/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          login: loginInput,
          password: passwordInput,
          server: serverInput,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setAccount(data.account);
        setStatusMessage(
          lang === 'ar'
            ? `تم الاتصال بنجاح بحساب MetaTrader 5 رقم #${loginInput} على سيرفر ${serverInput}`
            : `Successfully connected to MT5 Account #${loginInput} on ${serverInput}`
        );
      } else {
        setStatusMessage(lang === 'ar' ? 'فشل الاتصال بـ MT5' : 'Failed to connect to MT5');
      }
    } catch (e) {
      console.error(e);
      setStatusMessage(lang === 'ar' ? 'تعذر الاتصال بـ MT5 Bridge' : 'Network error connecting to MT5 Bridge');
    } finally {
      setIsConnecting(false);
    }
  };

  // Close MT5 Order
  const handleCloseOrder = async (ticket: number) => {
    try {
      const res = await fetch('/api/mt5/trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'CLOSE', ticket }),
      });
      const data = await res.json();
      if (data.success) {
        setPositions(data.positions);
        fetchMt5Data();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Open New MT5 Order
  const handleExecuteOrder = async () => {
    setIsExecutingOrder(true);
    try {
      const price = newOrderType === 'BUY' ? liveTick.ask : liveTick.bid;
      const res = await fetch('/api/mt5/trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'OPEN',
          symbol: newOrderSymbol,
          type: newOrderType,
          volume: newOrderVolume,
          price,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPositions(data.positions);
        fetchMt5Data();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsExecutingOrder(false);
    }
  };

  const totalOpenProfit = positions.reduce((acc, p) => acc + p.profit, 0);

  return (
    <div className="space-y-6">
      {/* Top Banner & Live Connection Indicator */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-500"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Radio className="w-6 h-6 animate-pulse" />
              </span>
              <div>
                <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
                  {lang === 'ar' ? 'ربط وتحكم منصة MetaTrader 5 (MT5 Live Bridge)' : 'MetaTrader 5 (MT5) Live Integration Hub'}
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>{account.connected ? 'CONNECTED (ONLINE)' : 'DISCONNECTED'}</span>
                  </span>
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'قراءة وتداول مباشر: الأسعار اللحظية، الشموع، أحجام التداول (Tick Volume) والصفقات المفتوحة'
                    : 'Real-time sync: Live Ticks, OHLC Candlesticks, Tick Volume & Instant Order Execution'}
                </p>
              </div>
            </div>
          </div>

          {/* Connected Server Badge */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
            <div>
              <div className="text-[10px] text-slate-400 font-medium">{lang === 'ar' ? 'الحساب المربوط:' : 'MT5 Account:'}</div>
              <div className="text-sm font-extrabold text-cyan-300 font-mono">
                #{account.login}
              </div>
            </div>

            <div className="h-8 w-px bg-slate-800"></div>

            <div>
              <div className="text-[10px] text-slate-400 font-medium">{lang === 'ar' ? 'السيرفر المباشر:' : 'Broker Server:'}</div>
              <div className="text-sm font-extrabold text-slate-100 font-mono">
                {account.server}
              </div>
            </div>

            <div className="h-8 w-px bg-slate-800"></div>

            <div>
              <div className="text-[10px] text-slate-400 font-medium">{lang === 'ar' ? 'سرعة الاستجابة:' : 'Server Ping:'}</div>
              <div className="text-sm font-extrabold text-emerald-400 font-mono">
                {account.pingMs} ms
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Account Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Balance */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'رأس المال (Balance)' : 'Balance'}</span>
          <div className="text-lg font-black text-slate-100 font-mono">
            ${account.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>

        {/* Equity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'السيولة الكلية (Equity)' : 'Equity'}</span>
          <div className="text-lg font-black text-emerald-400 font-mono">
            ${account.equity.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>

        {/* Floating PnL */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'الأرباح العائمة (Unrealized PnL)' : 'Unrealized PnL'}</span>
          <div className={`text-lg font-black font-mono ${totalOpenProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {totalOpenProfit >= 0 ? '+' : ''}${totalOpenProfit.toFixed(2)}
          </div>
        </div>

        {/* Margin */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'الهامش المستعمل (Margin)' : 'Used Margin'}</span>
          <div className="text-lg font-black text-amber-400 font-mono">
            ${account.margin.toFixed(2)}
          </div>
        </div>

        {/* Free Margin */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'الهامش المتاح (Free Margin)' : 'Free Margin'}</span>
          <div className="text-lg font-black text-cyan-400 font-mono">
            ${account.freeMargin.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>

        {/* Leverage & Margin Level */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-1">
          <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'مستوى الهامش (Margin Level)' : 'Margin Level'}</span>
          <div className="text-lg font-black text-indigo-300 font-mono">
            {account.marginLevel}%
          </div>
        </div>
      </div>

      {/* Main Credentials & Trade Execution Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credentials & Connection Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-cyan-400" />
            {lang === 'ar' ? 'إعدادات وبيانات حساب MetaTrader 5:' : 'MT5 Server Credentials:'}
          </h3>

          <form onSubmit={handleConnect} className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">{lang === 'ar' ? 'رقم الحساب (Login ID):' : 'Account Login ID:'}</label>
              <input
                type="text"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">{lang === 'ar' ? 'كلمة المرور (Trader Password):' : 'Trader Password:'}</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">{lang === 'ar' ? 'اسم السيرفر (Broker Server):' : 'Broker Server Name:'}</label>
              <input
                type="text"
                value={serverInput}
                onChange={(e) => setServerInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isConnecting}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 hover:opacity-95 transition disabled:opacity-50"
            >
              <RefreshCcw className={`w-4 h-4 ${isConnecting ? 'animate-spin' : ''}`} />
              <span>
                {isConnecting
                  ? lang === 'ar'
                    ? 'جاري الربط مع Headway MT5...'
                    : 'Connecting MT5...'
                  : lang === 'ar'
                  ? 'إعادة الاتصال والمزامنة الحية'
                  : 'Connect / Re-sync MT5'}
              </span>
            </button>
          </form>

          {statusMessage && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-300 font-mono">
              {statusMessage}
            </div>
          )}
        </div>

        {/* Live Order Book & Trade Execution Box */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              {lang === 'ar' ? 'تنفيذ صفقات مباشرة على سيرفر MT5 (Instant MT5 Trade Execution)' : 'Instant Trade Execution on MT5'}
            </h3>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span>Live Tick Volume:</span>
              <span className="text-cyan-400 font-bold">{liveTick.volume} ticks/s</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">{lang === 'ar' ? 'الرمز المالية:' : 'Symbol:'}</label>
              <select
                value={newOrderSymbol}
                onChange={(e) => setNewOrderSymbol(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono"
              >
                <option value="XAUUSD">XAU/USD (Gold Spot)</option>
                <option value="EURUSD">EUR/USD (Euro / Dollar)</option>
                <option value="GBPUSD">GBP/USD (Pound / Dollar)</option>
                <option value="BTCUSD">BTC/USD (Bitcoin)</option>
                <option value="NVDA">NVDA (NVIDIA Stock)</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">{lang === 'ar' ? 'حجم اللوت (Volume / Lots):' : 'Volume (Lots):'}</label>
              <input
                type="number"
                step="0.01"
                value={newOrderVolume}
                onChange={(e) => setNewOrderVolume(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono"
              />
            </div>

            <div className="flex items-end gap-2">
              <button
                onClick={() => {
                  setNewOrderType('BUY');
                  handleExecuteOrder();
                }}
                disabled={isExecutingOrder}
                className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition flex flex-col items-center justify-center shadow-lg shadow-emerald-600/20"
              >
                <span>BUY @ {liveTick.ask}</span>
              </button>

              <button
                onClick={() => {
                  setNewOrderType('SELL');
                  handleExecuteOrder();
                }}
                disabled={isExecutingOrder}
                className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition flex flex-col items-center justify-center shadow-lg shadow-rose-600/20"
              >
                <span>SELL @ {liveTick.bid}</span>
              </button>
            </div>
          </div>

          {/* Bid/Ask Spread Gauge */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs font-mono">
            <div className="text-slate-400">
              {lang === 'ar' ? 'سعر الطلب (Ask):' : 'Ask:'} <span className="text-emerald-400 font-bold">${liveTick.ask}</span>
            </div>
            <div className="text-slate-400">
              {lang === 'ar' ? 'الفارق (Spread):' : 'Spread:'} <span className="text-cyan-300 font-bold">{liveTick.spread} pips</span>
            </div>
            <div className="text-slate-400">
              {lang === 'ar' ? 'سعر العرض (Bid):' : 'Bid:'} <span className="text-rose-400 font-bold">${liveTick.bid}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Open Positions Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            {lang === 'ar' ? 'الصفقات المفتوحة حالياً على MetaTrader 5:' : 'Active MT5 Open Positions:'}
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Count: {positions.length} Active Positions
          </span>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800 pb-2 font-semibold">
                <th className="pb-3 pr-4">Ticket</th>
                <th className="pb-3">Symbol</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Lots</th>
                <th className="pb-3">Open Price</th>
                <th className="pb-3">Current Price</th>
                <th className="pb-3">S / L</th>
                <th className="pb-3">T / P</th>
                <th className="pb-3">Profit ($)</th>
                <th className="pb-3 pl-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {positions.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-6 text-center text-slate-500 font-sans">
                    {lang === 'ar' ? 'لا توجد صفقات مفتوحة حالياً على حساب MT5.' : 'No open positions currently on MT5.'}
                  </td>
                </tr>
              ) : (
                positions.map((p) => {
                  const isBuy = p.type === 'BUY';
                  const isPos = p.profit >= 0;
                  return (
                    <tr key={p.ticket} className="hover:bg-slate-800/40 transition">
                      <td className="py-3.5 pr-4 text-slate-400">#{p.ticket}</td>
                      <td className="py-3.5 font-bold text-slate-100">{p.symbol}</td>
                      <td className="py-3.5 font-extrabold">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] ${
                            isBuy ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          }`}
                        >
                          {p.type}
                        </span>
                      </td>
                      <td className="py-3.5 text-slate-200">{p.volume.toFixed(2)}</td>
                      <td className="py-3.5 text-slate-300">${p.openPrice}</td>
                      <td className="py-3.5 text-slate-100 font-bold">${p.currentPrice}</td>
                      <td className="py-3.5 text-rose-400">{p.sl ? `$${p.sl}` : '-'}</td>
                      <td className="py-3.5 text-emerald-400">{p.tp ? `$${p.tp}` : '-'}</td>
                      <td className={`py-3.5 font-black text-sm ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isPos ? '+' : ''}${p.profit.toFixed(2)}
                      </td>
                      <td className="py-3.5 pl-4">
                        <button
                          onClick={() => handleCloseOrder(p.ticket)}
                          className="px-2.5 py-1 rounded bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 font-bold text-[10px] transition"
                        >
                          {lang === 'ar' ? 'إغلاق الصفقة' : 'Close Order'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
