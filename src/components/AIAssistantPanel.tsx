import React, { useState, useRef, useEffect } from 'react';
import { SymbolInfo, ChatMessage } from '../types';
import {
  Bot,
  Send,
  Sparkles,
  User,
  RefreshCw,
  HelpCircle,
  Zap,
  TrendingUp,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';

interface AIAssistantPanelProps {
  selectedSymbol: SymbolInfo;
  lang: 'ar' | 'en';
}

export const AIAssistantPanel: React.FC<AIAssistantPanelProps> = ({ selectedSymbol, lang }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text:
        lang === 'ar'
          ? `مرحباً بك! أنا مساعد الذكاء الاصطناعي للتداول الكمي QuantCopilot. يمكنك سؤالي عن تحليل أي رمز مالي (${selectedSymbol.symbol})، تحديد أفضل نقاط الدخول، حساب نسبة النجاح، أو استفسارات إدارة المخاطر.`
          : `Hello! I am your Quantitative Trading AI Copilot. Ask me to analyze ${selectedSymbol.symbol}, recommend SL/TP setups, or calculate risk parameters.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputMessage;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          symbolContext: selectedSymbol.symbol,
          language: lang,
        }),
      });

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.text || (lang === 'ar' ? 'تعذر جلب الرد من الذكاء الاصطناعي.' : 'Unable to fetch response.'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        symbolContext: selectedSymbol.symbol,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: lang === 'ar' ? 'حدث خطأ في الاتصال بخدمة AI.' : 'Network error communicating with AI server.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    lang === 'ar' ? `حلل لي سهم/رمز ${selectedSymbol.symbol}` : `Analyze ${selectedSymbol.symbol}`,
    lang === 'ar' ? `هل أشتري أم أبيع ${selectedSymbol.symbol} الآن؟` : `Should I buy or sell ${selectedSymbol.symbol}?`,
    lang === 'ar' ? `ما هي أهداف وقف الخسارة والربح؟` : `What are the SL and TP levels?`,
    lang === 'ar' ? `ما نسبة نجاح الصفقة ونسبة المخاطرة؟` : `What is the win probability & risk ratio?`,
    lang === 'ar' ? `ما أهم الأخبار المؤثرة في الأسواق حالياً؟` : `What are the top market moving news?`,
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl h-[720px] flex flex-col justify-between">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              QuantCopilot AI
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-mono">
                Online
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              {lang === 'ar' ? `السياق الحالي: ${selectedSymbol.symbol}` : `Context Asset: ${selectedSymbol.symbol}`}
            </p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 no-scrollbar pr-2">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  isUser
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 border border-slate-700 text-cyan-400'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed font-sans shadow-md ${
                  isUser
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-tr-none'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none font-mono whitespace-pre-wrap'
                }`}
              >
                <div>{msg.text}</div>
                <div className="text-[10px] text-slate-400 text-left mt-2 opacity-70">
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3 items-center text-xs text-slate-400">
            <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
              <Bot className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
              <span>{lang === 'ar' ? 'جاري التحليل واستدعاء نموذج Gemini AI...' : 'QuantCopilot is thinking...'}</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompt Badges */}
      <div className="py-2 border-t border-slate-800/80">
        <span className="text-[11px] font-semibold text-slate-400 block mb-1.5 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          {lang === 'ar' ? 'أسئلة سريعة اقترحها النظام:' : 'Suggested Quick Prompts:'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(p)}
              disabled={loading}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="pt-2 flex items-center gap-2">
        <input
          type="text"
          placeholder={
            lang === 'ar'
              ? 'اكتب سؤالك هنا... (مثال: ما هو العائد المتوقع لـ NVDA برأس مال 10,000$) '
              : 'Ask QuantCopilot any trading or analysis question...'
          }
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !inputMessage.trim()}
          className="p-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold transition disabled:opacity-50 shrink-0 shadow-lg shadow-indigo-600/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
