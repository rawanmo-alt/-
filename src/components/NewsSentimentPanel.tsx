import React, { useState } from 'react';
import { NewsItem, SocialSentiment } from '../types';
import { MOCK_NEWS, MOCK_SOCIAL_SENTIMENT } from '../data/mockMarketData';
import {
  Newspaper,
  TrendingUp,
  TrendingDown,
  Smile,
  Frown,
  MessageSquare,
  Globe,
  Radio,
  Flame,
  Sparkles,
  ExternalLink,
  RefreshCcw
} from 'lucide-react';

interface NewsSentimentPanelProps {
  lang: 'ar' | 'en';
}

export const NewsSentimentPanel: React.FC<NewsSentimentPanelProps> = ({ lang }) => {
  const [news, setNews] = useState<NewsItem[]>(MOCK_NEWS);
  const [social, setSocial] = useState<SocialSentiment>(MOCK_SOCIAL_SENTIMENT);
  const [nlpInput, setNlpInput] = useState('');
  const [nlpResult, setNlpResult] = useState<string | null>(null);
  const [loadingNlp, setLoadingNlp] = useState(false);

  const handleAnalyzeCustomNews = async () => {
    if (!nlpInput.trim()) return;
    setLoadingNlp(true);
    try {
      const res = await fetch('/api/ai/news-sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newsHeadline: nlpInput, language: lang }),
      });
      const data = await res.json();
      setNlpResult(data.result || 'لا تتوفر نتائج.');
    } catch (e) {
      console.error(e);
      setNlpResult('حدث خطأ أثناء الاتصال بالخادم.');
    } finally {
      setLoadingNlp(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Fear & Greed Social Index */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sentiment Index Card */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" />
              {lang === 'ar' ? 'مؤشر مشاعر الخوف والجشع الذكي' : 'Smart Fear & Greed Gauge'}
            </h3>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
              {social.status}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-4xl font-black text-emerald-400 font-mono">
                {social.overallScore} / 100
              </div>
              <div className="text-xs text-slate-400 mt-1">
                {lang === 'ar' ? 'تفاؤل مرتفع جداً في الأسواق' : 'Strong Bullish Sentiment'}
              </div>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-emerald-500 flex items-center justify-center bg-slate-950 font-black text-emerald-400 text-lg">
              {social.overallScore}%
            </div>
          </div>

          {/* Platform Breakdown */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-slate-800">
            <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">X (Twitter)</span>
              <span className="font-mono text-emerald-400 font-bold">{social.xScore}%</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">Reddit</span>
              <span className="font-mono text-emerald-400 font-bold">{social.redditScore}%</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">Telegram</span>
              <span className="font-mono text-emerald-400 font-bold">{social.telegramScore}%</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">Google Trends</span>
              <span className="font-mono text-emerald-400 font-bold">{social.googleTrendsScore}%</span>
            </div>
          </div>
        </div>

        {/* Custom AI News NLP Analyzer */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            {lang === 'ar' ? 'محلل الأخبار المخصص بنماذج المعالجة اللغوية NLP' : 'AI News NLP Sentiment Analyzer'}
          </h3>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder={
                lang === 'ar'
                  ? 'أدخل أي خبر اقتصادي أو بيان صحفي لتحليله فورياً... (مثال: الفيدرالي يثبت الفائدة)'
                  : 'Enter news headline or economic announcement for instant NLP classification...'
              }
              value={nlpInput}
              onChange={(e) => setNlpInput(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleAnalyzeCustomNews}
              disabled={loadingNlp || !nlpInput.trim()}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 transition disabled:opacity-50 shrink-0"
            >
              {loadingNlp ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{lang === 'ar' ? 'تحليل الخبر' : 'Analyze News'}</span>
            </button>
          </div>

          {nlpResult && (
            <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 text-xs text-slate-200 leading-relaxed font-mono whitespace-pre-wrap">
              {nlpResult}
            </div>
          )}

          {/* Trending Keywords Bar */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-400 block mb-2">
              {lang === 'ar' ? 'أبرز الهاشتاجات والكلمات الأكثر تداولاً:' : 'Top Trending Keywords:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {social.topTrendingKeywords.map((kw, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-medium text-indigo-300"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Real-Time News Stream List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-cyan-400" />
          {lang === 'ar' ? 'خلاصة الأخبار الاقتصادية والمالية اللحظية (Real-time News Feed)' : 'Real-Time Financial News Stream'}
        </h3>

        <div className="divide-y divide-slate-800/80">
          {news.map((item) => {
            const isPos = item.sentiment === 'POSITIVE';
            const isNeg = item.sentiment === 'NEGATIVE';
            return (
              <div key={item.id} className="py-4 space-y-2 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-100 hover:text-indigo-400 transition cursor-pointer">
                      {lang === 'ar' ? item.titleAr : item.title}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span className="font-semibold text-slate-400">{item.source}</span>
                      <span>•</span>
                      <span>{item.publishedAt}</span>
                      <span>•</span>
                      <span className="text-indigo-400 font-mono">Impact: {item.impact}</span>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-xl text-xs font-extrabold shrink-0 ${
                      isPos
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : isNeg
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.sentiment} ({item.sentimentScore > 0 ? '+' : ''}
                    {item.sentimentScore})
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {lang === 'ar' ? item.summaryAr : item.summaryEn}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] text-slate-500">{lang === 'ar' ? 'الرموز المتأثرة:' : 'Affected Assets:'}</span>
                  {item.affectedSymbols.map((sym, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-cyan-300"
                    >
                      {sym}
                    </span>
                  ))}
                  <span className="text-[11px] text-slate-500 mr-auto">
                    {lang === 'ar' ? 'مدة التأثير:' : 'Duration:'} {item.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
