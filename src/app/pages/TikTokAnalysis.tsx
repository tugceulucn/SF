import { useState } from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip
} from 'recharts';
import DashboardLayout from '../components/DashboardLayout';
import {
  Search, Filter, Download, Save, Share2, Copy,
  Lightbulb, MessageSquare, Target, AlertTriangle,
  TrendingUp, ChevronDown, MoreHorizontal, Zap, FileText
} from 'lucide-react';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.78a4.85 4.85 0 01-1.02-.09z" />
  </svg>
);

const sentimentData = [
  { name: 'Positive', value: 66, color: '#F472B6' },
  { name: 'Neutral', value: 22, color: '#FBBF24' },
  { name: 'Negative', value: 12, color: '#F43F5E' },
];

const summaryCards = [
  { label: 'Total Comments', val: '2,847', color: '#F472B6' },
  { label: 'Positive', val: '1,891 (66%)', color: '#10B981' },
  { label: 'Neutral', val: '614 (22%)', color: '#FBBF24' },
  { label: 'Negative', val: '342 (12%)', color: '#F43F5E' },
  { label: 'Questions', val: '287', color: '#FBCFE8' },
  { label: 'Purchase Intent', val: '156', color: '#F59E0B' },
  { label: 'Complaints', val: '89', color: '#FB7185' },
  { label: 'Suggestions', val: '134', color: '#34D399' },
];

const themeClusters = [
  { name: 'Pricing & Cost', count: 287, sample: '"How much does this cost? Is it worth the price?"' },
  { name: 'Product Availability', count: 198, sample: '"When will the blue one be back in stock?"' },
  { name: 'Tutorial Requests', count: 176, sample: '"Can you do a step-by-step on how to use this?"' },
  { name: 'Sizing & Fit', count: 143, sample: '"What size is she wearing? I\'m between sizes!"' },
  { name: 'Shipping Times', count: 98, sample: '"Does this ship internationally? How long does it take?"' },
  { name: 'Quality Feedback', count: 72, sample: '"I got mine last week, the quality is amazing!"' },
];

const commentsData = [
  { user: '@sarah_m', comment: 'Do you ship to Australia?? I need this in my life!', likes: 482, sentiment: 'Positive', category: 'Shipping', date: 'Mar 20' },
  { user: '@tylerk98', comment: 'Finally a brand that actually delivers on the hype', likes: 341, sentiment: 'Very Positive', category: 'Praise', date: 'Mar 20' },
  { user: '@fashionista_22', comment: 'What size is she wearing? I\'m a 6 but between sizes', likes: 278, sentiment: 'Neutral', category: 'Question', date: 'Mar 20' },
  { user: '@mike_dior', comment: 'I ordered 2 weeks ago and still nothing. Terrible shipping', likes: 156, sentiment: 'Negative', category: 'Complaint', date: 'Mar 19' },
  { user: '@buyingthisrn', comment: 'Dropping link in bio? I need to buy this right now', likes: 234, sentiment: 'Positive', category: 'Purchase Intent', date: 'Mar 19' },
  { user: '@creativemind', comment: 'Can you do a tutorial showing all the ways to style this?', likes: 198, sentiment: 'Neutral', category: 'Request', date: 'Mar 18' },
  { user: '@price_checker', comment: 'Is there a discount code anywhere? Seems expensive', likes: 87, sentiment: 'Neutral', category: 'Pricing', date: 'Mar 18' },
  { user: '@superbuyer99', comment: 'Just bought it! Your page convinced me instantly', likes: 312, sentiment: 'Very Positive', category: 'Purchase Intent', date: 'Mar 18' },
];

const opportunities = [
  { title: 'Create a Shipping FAQ Video', desc: '287 comments ask about shipping costs and delivery times. A dedicated FAQ video could convert many of these into buyers.', priority: 'High', priorityColor: '#F43F5E', count: 287 },
  { title: 'Publish a Sizing Guide', desc: '143 comments mention sizing confusion. A fit guide reel with measurements could reduce hesitation.', priority: 'High', priorityColor: '#F43F5E', count: 143 },
  { title: 'Announce Restock Dates Early', desc: '198 people asked about availability. Announce restocks 48h early to generate urgency and capture intent.', priority: 'Medium', priorityColor: '#F59E0B', count: 198 },
  { title: 'Feature Customer Reviews', desc: '72 organic praise comments. Reposting authentic reactions as content could amplify social proof.', priority: 'Low', priorityColor: '#10B981', count: 72 },
];

const tabOptions = ['Content Opportunities', 'Questions', 'Pain Points', 'Purchase Intent'];

const filterChips = [
  { label: 'Language: All', active: true },
  { label: 'Sort: Top Liked', active: true },
  { label: 'Include Replies: ON', active: true },
  { label: 'Remove Spam: ON', active: true },
  { label: 'Detect Sentiment: ON', active: true },
  { label: 'Detect Intent: ON', active: true },
];

function SentimentBadge({ val }: { val: string }) {
  const map: Record<string, { bg: string; color: string }> = {
    'Positive': { bg: 'rgba(244,114,182,0.15)', color: '#FBCFE8' },
    'Very Positive': { bg: 'rgba(16,185,129,0.15)', color: '#10B981' },
    'Neutral': { bg: 'rgba(251,191,36,0.15)', color: '#FCD34D' },
    'Negative': { bg: 'rgba(244,63,94,0.15)', color: '#FB7185' },
  };
  const style = map[val] ?? { bg: 'rgba(255,255,255,0.08)', color: '#94A3B8' };
  return (
    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ background: style.bg, color: style.color }}>
      {val}
    </span>
  );
}

export default function TikTokAnalysis() {
  const [url, setUrl] = useState('');
  const [activeTab, setActiveTab] = useState('Content Opportunities');
  const [showResults] = useState(true);

  return (
    <DashboardLayout title="TikTok Analysis">
      {/* URL Input card */}
      <div className="mb-5 p-6 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="flex items-center gap-2 mb-1">
          <TikTokIcon />
          <h2 className="text-white font-semibold">TikTok Comment Analysis</h2>
        </div>
        <p className="text-slate-500 text-xs mb-5">Paste any public TikTok video URL to analyze all comments instantly.</p>
        <div className="flex gap-3">
          <div
            className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border transition-all"
            style={{ background: '#222220', borderColor: '#2E2E2C' }}
          >
            <TikTokIcon />
            <input
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://www.tiktok.com/@user/video/1234567890"
              className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
              onFocus={e => { (e.target.parentElement as HTMLElement).style.borderColor = '#F472B6'; (e.target.parentElement as HTMLElement).style.boxShadow = '0 0 0 3px rgba(244,114,182,0.15)'; }}
              onBlur={e => { (e.target.parentElement as HTMLElement).style.borderColor = '#2E2E2C'; (e.target.parentElement as HTMLElement).style.boxShadow = 'none'; }}
            />
          </div>
          <button
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm flex-shrink-0 transition-all"
            style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', boxShadow: '0 0 20px rgba(244,114,182,0.3)' }}
          >
            <Zap className="w-4 h-4" />
            Analyze Comments
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-slate-600">
          or{' '}
          <button className="transition-colors" style={{ color: '#F472B6' }}>select from recent analyses</button>
        </p>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterChips.map((chip, i) => (
          <button
            key={i}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
            style={chip.active ? {
              background: 'rgba(244,114,182,0.15)',
              borderColor: 'rgba(244,114,182,0.4)',
              color: '#FBCFE8',
            } : {
              background: '#1A1A18',
              borderColor: '#2E2E2C',
              color: '#64748B',
            }}
          >
            {chip.label}
            <ChevronDown className="w-3 h-3" />
          </button>
        ))}
      </div>

      {showResults && (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-4 gap-3 mb-5">
            {summaryCards.map((card, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border text-center transition-all"
                style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${card.color}40`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; }}
              >
                <div className="text-lg font-bold text-white mb-0.5">{card.val}</div>
                <div className="text-[11px]" style={{ color: card.color }}>{card.label}</div>
              </div>
            ))}
          </div>

          {/* Charts + AI Summary */}
          <div className="grid grid-cols-5 gap-5 mb-5">
            {/* Pie chart */}
            <div className="col-span-2 p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
              <h3 className="text-white font-semibold text-sm mb-4">Sentiment Breakdown</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {sentimentData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => [`${val}%`, '']} contentStyle={{ background: '#1A1A18', border: '1px solid #2E2E2C', borderRadius: '8px', fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {sentimentData.map(s => (
                  <div key={s.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                      <span className="text-slate-400">{s.name}</span>
                    </div>
                    <span className="text-white font-medium">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Summary */}
            <div
              className="col-span-3 p-5 rounded-xl border relative overflow-hidden"
              style={{ background: '#1A1A18', borderColor: 'rgba(244,114,182,0.3)' }}
            >
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(244,114,182,0.08), rgba(236,72,153,0.05))' }} />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(244,114,182,0.25)' }}>
                    <Zap className="w-3.5 h-3.5" style={{ color: '#FBCFE8' }} />
                  </div>
                  <span className="text-white font-semibold text-sm">AI Analysis Summary</span>
                  <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8' }}>GPT-4o</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  Audience response is <span className="text-white font-medium">predominantly positive (66%)</span>. Key themes: pricing inquiries (31%), product availability (22%), tutorial requests (18%). <span className="text-amber-400 font-medium">156 high-intent purchase signals</span> detected.
                </p>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  Recommend creating a <span className="font-medium" style={{ color: '#F472B6' }}>FAQ video addressing top shipping questions</span> — this alone could convert an estimated 40-60 high-intent commenters. Also consider announcing restock dates 48h early to capture urgency.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Strong Purchase Intent', '31% Pricing Theme', 'FAQ Video Opportunity', 'Restock Urgency'].map(tag => (
                    <span key={tag} className="text-[10px] px-2 py-1 rounded-full font-medium" style={{ background: 'rgba(244,114,182,0.15)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.3)' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Theme Clusters */}
          <div className="mb-5">
            <h3 className="text-white font-semibold text-sm mb-3">Theme Clusters</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {themeClusters.map((theme, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-64 p-4 rounded-xl border transition-all"
                  style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,114,182,0.4)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 15px rgba(244,114,182,0.1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-xs font-semibold">{theme.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(244,114,182,0.15)', color: '#FBCFE8' }}>
                      {theme.count}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] leading-relaxed italic">"{theme.sample}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Comments table */}
          <div className="mb-5 rounded-xl border overflow-hidden" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#2E2E2C' }}>
              <h3 className="text-white font-semibold text-sm">Comments</h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs" style={{ background: '#222220', borderColor: '#2E2E2C', color: '#64748B' }}>
                  <Search className="w-3 h-3" />
                  <input type="text" placeholder="Search comments..." className="bg-transparent outline-none text-white placeholder-slate-600 w-28" />
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs" style={{ background: '#222220', borderColor: '#2E2E2C', color: '#64748B' }}>
                  <Filter className="w-3 h-3" />
                  Filter
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ borderBottom: '1px solid #2E2E2C' }}>
                    {['User', 'Comment', 'Likes', 'Sentiment', 'Category', 'Date', ''].map(h => (
                      <th key={h} className="px-5 py-3 text-left text-slate-500 font-medium whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {commentsData.map((row, i) => (
                    <tr
                      key={i}
                      style={{ borderBottom: i < commentsData.length - 1 ? '1px solid #2E2E2C' : 'none' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      <td className="px-5 py-3.5 font-medium whitespace-nowrap" style={{ color: '#F472B6' }}>{row.user}</td>
                      <td className="px-5 py-3.5 text-slate-300 max-w-[280px]">
                        <p className="truncate">{row.comment}</p>
                      </td>
                      <td className="px-5 py-3.5 text-slate-400 whitespace-nowrap">❤ {row.likes}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap"><SentimentBadge val={row.sentiment} /></td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: '#222220', color: '#64748B', border: '1px solid #2E2E2C' }}>
                          {row.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">{row.date}</td>
                      <td className="px-5 py-3.5">
                        <button className="text-slate-600 hover:text-slate-400 transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-5 rounded-xl border overflow-hidden" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
            <div className="flex border-b" style={{ borderColor: '#2E2E2C' }}>
              {tabOptions.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-5 py-3.5 text-xs font-medium transition-all border-b-2"
                  style={{
                    color: activeTab === tab ? '#FBCFE8' : '#64748B',
                    borderColor: activeTab === tab ? '#F472B6' : 'transparent',
                    background: activeTab === tab ? 'rgba(244,114,182,0.05)' : 'transparent',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-5">
              {activeTab === 'Content Opportunities' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {opportunities.map((opp, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-xl border transition-all"
                      style={{ background: '#222220', borderColor: '#2E2E2C' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,114,182,0.3)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; }}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(244,114,182,0.2)' }}>
                            <Lightbulb className="w-3.5 h-3.5" style={{ color: '#FBCFE8' }} />
                          </div>
                          <span className="text-white text-xs font-semibold">{opp.title}</span>
                        </div>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-medium flex-shrink-0"
                          style={{ background: `${opp.priorityColor}20`, color: opp.priorityColor, border: `1px solid ${opp.priorityColor}40` }}
                        >
                          {opp.priority}
                        </span>
                      </div>
                      <p className="text-slate-400 text-xs leading-relaxed mb-3">{opp.desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-slate-600">{opp.count} comments signaling this</span>
                        <button
                          className="text-[11px] px-3 py-1.5 rounded-lg font-semibold transition-all"
                          style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.3)' }}
                        >
                          Create Content →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Questions' && (
                <div className="space-y-2">
                  {[
                    { q: 'Do you ship internationally?', count: 89 },
                    { q: 'What size should I get if I\'m between sizes?', count: 67 },
                    { q: 'Will you restock the blue colorway soon?', count: 54 },
                    { q: 'Is there a discount code available?', count: 43 },
                    { q: 'How long does shipping take?', count: 38 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#222220', border: '1px solid #2E2E2C' }}>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded" style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8' }}>Q</span>
                      <span className="flex-1 text-sm text-slate-300">{item.q}</span>
                      <span className="text-xs text-slate-500">{item.count} asked</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Pain Points' && (
                <div className="space-y-2">
                  {[
                    { pain: 'Shipping takes too long', count: 45 },
                    { pain: 'Size runs small / inconsistent sizing', count: 38 },
                    { pain: 'Product goes out of stock too fast', count: 29 },
                    { pain: 'Price feels high for the quality', count: 22 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#222220', border: '1px solid #2E2E2C' }}>
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" style={{ color: '#F43F5E' }} />
                      <span className="flex-1 text-sm text-slate-300">{item.pain}</span>
                      <span className="text-xs text-slate-500">{item.count} mentions</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Purchase Intent' && (
                <div className="space-y-2">
                  {[
                    { comment: 'Dropping link in bio? I need to buy this right now', likes: 234 },
                    { comment: 'Just bought it! Your page convinced me instantly', likes: 312 },
                    { comment: 'Adding to cart as soon as it restocks', likes: 189 },
                    { comment: 'Can I still get this? Taking my wallet out rn', likes: 156 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#222220', border: '1px solid #2E2E2C' }}>
                      <Target className="w-4 h-4 flex-shrink-0" style={{ color: '#F472B6' }} />
                      <span className="flex-1 text-sm text-slate-300">{item.comment}</span>
                      <span className="text-xs text-slate-500">❤ {item.likes}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action bar */}
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-all" style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', boxShadow: '0 0 15px rgba(244,114,182,0.3)' }}>
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all" style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}>
              <Save className="w-4 h-4" />
              Save Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all" style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}>
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all" style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}>
              <Copy className="w-4 h-4" />
              Copy Link
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all" style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}>
              <FileText className="w-4 h-4" />
              Full Report
            </button>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}