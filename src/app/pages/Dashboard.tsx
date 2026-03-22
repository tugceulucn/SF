import { Link } from 'react-router';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import DashboardLayout from '../components/DashboardLayout';
import {
  TrendingUp, TrendingDown, MessageSquare, Target, FileText,
  BarChart3, Zap, Download, ArrowRight, Instagram, Youtube
} from 'lucide-react';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.78a4.85 4.85 0 01-1.02-.09z" />
  </svg>
);

// Generate 30 days of volume data
const volumeData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 2, i + 1); // March 2026
  return {
    day: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    comments: Math.floor(800 + Math.random() * 1800 + Math.sin(i / 3) * 400),
  };
});

const sentimentData = [
  { name: 'Positive', value: 71, color: '#F472B6' },
  { name: 'Neutral', value: 17, color: '#FBBF24' },
  { name: 'Negative', value: 12, color: '#F43F5E' },
];

const themes = [
  { label: 'Pricing Questions', count: 287, pct: 80 },
  { label: 'Tutorial Requests', count: 198, pct: 55 },
  { label: 'Availability', count: 176, pct: 49 },
  { label: 'Sizing Issues', count: 143, pct: 40 },
];

const topQuestions = [
  { q: 'Do you ship internationally?', likes: 482 },
  { q: 'What size should I get if I\'m between sizes?', likes: 341 },
  { q: 'Will you restock the blue colorway?', likes: 278 },
];

const actions = [
  { text: 'Create a FAQ video about shipping costs', link: '/dashboard/opportunities' },
  { text: 'Address sizing questions with a fit guide', link: '/dashboard/opportunities' },
  { text: 'Announce restock dates to capture intent', link: '/dashboard/opportunities' },
];

const recentAnalyses = [
  { title: 'Summer Collection Drop', platform: 'TikTok', comments: 2847, sentiment: 'Positive', sentimentVal: 71, status: 'Complete', date: 'Mar 20, 2026' },
  { title: 'Behind the Scenes Video', platform: 'TikTok', comments: 1203, sentiment: 'Very Positive', sentimentVal: 86, status: 'Complete', date: 'Mar 18, 2026' },
  { title: 'Product Tutorial #12', platform: 'TikTok', comments: 987, sentiment: 'Mixed', sentimentVal: 54, status: 'Complete', date: 'Mar 15, 2026' },
  { title: 'Brand Collab Announcement', platform: 'TikTok', comments: 3421, sentiment: 'Positive', sentimentVal: 68, status: 'Processing', date: 'Mar 21, 2026' },
];

const statCards = [
  { label: 'Total Analyzed', value: '48,291', icon: BarChart3, trend: '+12% this week', up: true, color: '#F472B6' },
  { label: 'Positive Sentiment', value: '71%', icon: TrendingUp, trend: '↑ from 68%', up: true, color: '#10B981' },
  { label: 'Questions Detected', value: '1,842', icon: MessageSquare, trend: '+94 this week', up: true, color: '#FBBF24' },
  { label: 'Purchase Intent', value: '423', icon: Target, trend: 'High signal', up: true, color: '#F59E0B' },
  { label: 'Saved Reports', value: '12', icon: FileText, trend: '2 new this week', up: true, color: '#FBCFE8' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 rounded-lg border text-xs" style={{ background: '#1A1A18', borderColor: '#2E2E2C', color: '#CBD5E1' }}>
        <div className="font-medium mb-1">{label}</div>
        <div style={{ color: '#FBCFE8' }}>{payload[0].value.toLocaleString()} comments</div>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <DashboardLayout title="Overview">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Overview</h1>
          <p className="text-slate-500 text-sm">March 21, 2026</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard/analysis"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all"
            style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', boxShadow: '0 0 15px rgba(244,114,182,0.3)' }}
          >
            <Zap className="w-4 h-4" />
            Analyze New Video
          </Link>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all"
            style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,114,182,0.4)'; (e.currentTarget as HTMLElement).style.color = '#E2E8F0'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; (e.currentTarget as HTMLElement).style.color = '#94A3B8'; }}
          >
            <Download className="w-4 h-4" />
            Export Last Report
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="flex-shrink-0 w-52 p-5 rounded-xl border transition-all"
              style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,114,182,0.3)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${card.color}20` }}>
                  <Icon className="w-3.5 h-3.5" style={{ color: card.color }} />
                </div>
                <span className="text-xs text-slate-500">{card.label}</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{card.value}</div>
              <div className="flex items-center gap-1 text-xs" style={{ color: card.up ? '#10B981' : '#F43F5E' }}>
                {card.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {card.trend}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-5 gap-5 mb-5">
        {/* Area chart */}
        <div className="col-span-3 p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold text-sm">Comment Volume</h3>
              <p className="text-slate-500 text-xs">Last 30 days</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#10B981' }}>
              <TrendingUp className="w-3.5 h-3.5" />
              +18% vs prev month
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={volumeData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="pinkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F472B6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#F472B6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2E2E2C" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="comments" stroke="#F472B6" strokeWidth={2} fill="url(#pinkGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="col-span-2 p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm mb-1">Sentiment Split</h3>
          <p className="text-slate-500 text-xs mb-4">Based on 48,291 comments</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                {sentimentData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => [`${val}%`, '']} contentStyle={{ background: '#1A1A18', border: '1px solid #2E2E2C', borderRadius: '8px', fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {sentimentData.map(s => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                <span className="text-slate-400 flex-1">{s.name}</span>
                <span className="text-white font-medium">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights row */}
      <div className="grid grid-cols-3 gap-5 mb-5">
        {/* Recurring themes */}
        <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm mb-4">Recurring Themes</h3>
          <div className="space-y-3">
            {themes.map((theme, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-300">{theme.label}</span>
                  <span className="text-xs font-medium text-white">{theme.count}</span>
                </div>
                <div className="w-full h-1.5 rounded-full" style={{ background: '#2E2E2C' }}>
                  <div className="h-1.5 rounded-full" style={{ width: `${theme.pct}%`, background: 'linear-gradient(90deg, #F472B6, #EC4899)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top questions */}
        <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm mb-4">Top Questions</h3>
          <div className="space-y-3">
            {topQuestions.map((q, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: '#222220' }}>
                <div className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5" style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8' }}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-300 leading-relaxed">{q.q}</p>
                  <span className="text-[10px] text-slate-500">❤ {q.likes} likes</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended actions */}
        <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm mb-4">Recommended Actions</h3>
          <div className="space-y-3">
            {actions.map((action, i) => (
              <Link
                key={i}
                to={action.link}
                className="flex items-start gap-3 p-3 rounded-lg border transition-all group"
                style={{ background: '#222220', borderColor: '#2E2E2C' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,114,182,0.3)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; }}
              >
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: '#F472B6' }} />
                <p className="text-xs text-slate-300 flex-1 leading-relaxed">{action.text}</p>
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-slate-600 group-hover:text-pink-400 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent analysis table */}
      <div className="mb-5 rounded-xl border overflow-hidden" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm">Recent Analyses</h3>
          <Link to="/dashboard/analysis" className="text-xs transition-colors" style={{ color: '#F472B6' }}>View all</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid #2E2E2C' }}>
                {['Video', 'Platform', 'Comments', 'Sentiment', 'Status', 'Date', ''].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-slate-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentAnalyses.map((row, i) => (
                <tr key={i} style={{ borderBottom: i < recentAnalyses.length - 1 ? '1px solid #2E2E2C' : 'none' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#222220', border: '1px solid #2E2E2C' }}>
                        <TikTokIcon />
                      </div>
                      <span className="text-white font-medium truncate max-w-[160px]">{row.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ background: 'rgba(251,191,36,0.15)', color: '#FCD34D', border: '1px solid rgba(251,191,36,0.3)' }}>
                      {row.platform}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-300">{row.comments.toLocaleString()}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full" style={{ background: '#2E2E2C' }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${row.sentimentVal}%`, background: row.sentimentVal > 70 ? '#10B981' : row.sentimentVal > 50 ? '#F59E0B' : '#F43F5E' }} />
                      </div>
                      <span className="text-slate-300">{row.sentiment}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={row.status === 'Complete' ? { background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' } : { background: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.3)' }}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">{row.date}</td>
                  <td className="px-5 py-3.5">
                    <Link to="/dashboard/analysis" className="text-xs transition-colors" style={{ color: '#F472B6' }}>Open →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Roadmap teaser */}
      <div
        className="p-6 rounded-xl border relative overflow-hidden"
        style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(244,114,182,0.05), rgba(236,72,153,0.05))' }} />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4" style={{ color: '#FBCFE8' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#FBCFE8' }}>Coming Soon to SignalFlow</span>
            </div>
            <h3 className="text-white font-semibold text-base mb-1">More Platforms. More Intelligence.</h3>
            <p className="text-slate-400 text-sm">Publishing Workflows · Multi-platform Analytics · Team Collaboration</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {[
              { label: 'Instagram', Icon: Instagram },
              { label: 'YouTube', Icon: Youtube },
              { label: 'X / Twitter', Icon: null },
            ].map(({ label, Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium"
                style={{ background: '#222220', borderColor: '#2E2E2C', color: '#475569' }}
              >
                {Icon ? <Icon className="w-3.5 h-3.5" /> : <span className="font-bold text-[10px]">𝕏</span>}
                {label}
                <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: '#2E2E2C', color: '#475569' }}>Soon</span>
              </div>
            ))}
            <button
              className="px-4 py-2 rounded-lg text-xs font-semibold border transition-all"
              style={{ borderColor: 'rgba(244,114,182,0.4)', color: '#FBCFE8', background: 'rgba(244,114,182,0.1)' }}
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}