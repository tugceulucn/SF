import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';
import DashboardLayout from '../components/DashboardLayout';
import {
  MessageSquare, TrendingUp, Calendar, Hash, ArrowUpRight, Users
} from 'lucide-react';

// 14 days of sentiment data
const sentimentTimeline = Array.from({ length: 14 }, (_, i) => {
  const date = new Date(2026, 2, 8 + i);
  return {
    day: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    positive: Math.floor(60 + Math.random() * 20),
    neutral: Math.floor(15 + Math.random() * 12),
    negative: Math.floor(5 + Math.random() * 10),
  };
});

const topQuestions = [
  { question: 'Do you ship internationally?', freq: 89, maxFreq: 89 },
  { question: 'What size should I get?', freq: 67, maxFreq: 89 },
  { question: 'Will you restock the blue color?', freq: 54, maxFreq: 89 },
  { question: 'Is there a discount code?', freq: 43, maxFreq: 89 },
  { question: 'How long does shipping take?', freq: 38, maxFreq: 89 },
  { question: 'Is this suitable for beginners?', freq: 27, maxFreq: 89 },
];

const trends = [
  { topic: '#SizingGuide', change: '+142%', desc: 'Sizing questions up sharply this week — consider a fit guide', color: '#10B981', up: true },
  { topic: 'Shipping Cost', change: '+67%', desc: 'Shipping frustration increasing — FAQ content recommended', color: '#F59E0B', up: true },
  { topic: 'Restocking', change: '+38%', desc: 'Availability requests rising with new collection hype', color: '#F472B6', up: true },
];

const personaTypes = [
  { label: 'Potential Buyers', pct: 42, color: '#F472B6', desc: 'High purchase intent signals' },
  { label: 'Creator Fans', pct: 31, color: '#FBBF24', desc: 'Loyal community members' },
  { label: 'Question Askers', pct: 17, color: '#F59E0B', desc: 'Seeking information before buying' },
  { label: 'Casual Viewers', pct: 10, color: '#475569', desc: 'Low intent, browsing content' },
];

const statCards = [
  { label: 'Top Question Theme', value: 'Shipping & Delivery', icon: MessageSquare, color: '#F472B6' },
  { label: 'Avg Sentiment', value: '71% Positive', icon: TrendingUp, color: '#10B981' },
  { label: 'Peak Engagement Day', value: 'Thursday', icon: Calendar, color: '#FBBF24' },
  { label: 'Trending Topic', value: '#SizingGuide', icon: Hash, color: '#F59E0B' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 rounded-lg border text-xs space-y-1" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="text-slate-400 font-medium mb-1">{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span style={{ color: p.color }}>{p.name}: {p.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AudienceSignals() {
  return (
    <DashboardLayout title="Audience Signals">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Audience Signals</h1>
        <p className="text-slate-500 text-sm">Deep insights into how your audience thinks, feels, and behaves.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="p-5 rounded-xl border transition-all"
              style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${card.color}40`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${card.color}20` }}>
                  <Icon className="w-3.5 h-3.5" style={{ color: card.color }} />
                </div>
                <span className="text-xs text-slate-500">{card.label}</span>
              </div>
              <div className="text-white font-bold text-base">{card.value}</div>
            </div>
          );
        })}
      </div>

      {/* Sentiment timeline chart */}
      <div className="p-5 rounded-xl border mb-5" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-white font-semibold text-sm">Sentiment Over Time</h3>
            <p className="text-slate-500 text-xs">Last 14 days</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            {[
              { label: 'Positive', color: '#F472B6' },
              { label: 'Neutral', color: '#FBBF24' },
              { label: 'Negative', color: '#F43F5E' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
                <span className="text-slate-400">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={sentimentTimeline} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="posGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F472B6" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#F472B6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="neuGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBBF24" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#FBBF24" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="negGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#F43F5E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2E2E2C" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} interval={1} />
            <YAxis tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} unit="%" />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="positive" name="Positive" stroke="#F472B6" strokeWidth={2} fill="url(#posGrad)" />
            <Area type="monotone" dataKey="neutral" name="Neutral" stroke="#FBBF24" strokeWidth={2} fill="url(#neuGrad)" />
            <Area type="monotone" dataKey="negative" name="Negative" stroke="#F43F5E" strokeWidth={2} fill="url(#negGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Questions + Trends */}
      <div className="grid grid-cols-5 gap-5 mb-5">
        {/* Most common questions */}
        <div className="col-span-3 p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm mb-5">Most Common Questions</h3>
          <div className="space-y-4">
            {topQuestions.map((q, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-300 flex-1 pr-4">{q.question}</span>
                  <span className="text-xs font-semibold text-white flex-shrink-0">{q.freq}</span>
                </div>
                <div className="w-full h-1.5 rounded-full" style={{ background: '#2E2E2C' }}>
                  <div
                    className="h-1.5 rounded-full"
                    style={{ width: `${(q.freq / q.maxFreq) * 100}%`, background: 'linear-gradient(90deg, #F472B6, #EC4899)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emerging trends */}
        <div className="col-span-2 p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm mb-5">Emerging Trends</h3>
          <div className="space-y-3">
            {trends.map((trend, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border"
                style={{ background: '#222220', borderColor: '#2E2E2C' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white text-xs font-semibold">{trend.topic}</span>
                  <span className="flex items-center gap-1 text-xs font-bold" style={{ color: trend.color }}>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    {trend.change}
                  </span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">{trend.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audience Persona */}
      <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="flex items-center gap-2 mb-5">
          <Users className="w-4 h-4" style={{ color: '#FBCFE8' }} />
          <h3 className="text-white font-semibold text-sm">Audience Persona Breakdown</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {personaTypes.map((persona, i) => (
            <div
              key={i}
              className="p-4 rounded-xl border text-center"
              style={{ background: '#222220', borderColor: '#2E2E2C' }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold"
                style={{ background: `${persona.color}20`, color: persona.color, border: `2px solid ${persona.color}40` }}
              >
                {persona.pct}%
              </div>
              <div className="text-white text-xs font-semibold mb-1">{persona.label}</div>
              <div className="text-slate-500 text-[11px]">{persona.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}