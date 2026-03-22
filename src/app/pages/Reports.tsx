import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import {
  Plus, Download, ExternalLink, FileText, Filter,
  MessageSquare, Calendar, TrendingUp
} from 'lucide-react';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.78a4.85 4.85 0 01-1.02-.09z" />
  </svg>
);

const reports = [
  {
    title: 'Summer Collection Drop',
    date: 'March 20, 2026',
    comments: 2847,
    sentiment: 'Positive',
    sentimentVal: 71,
    sentimentColor: '#10B981',
    tags: ['Purchase Intent', 'High Engagement'],
  },
  {
    title: 'Behind the Scenes Video',
    date: 'March 18, 2026',
    comments: 1203,
    sentiment: 'Very Positive',
    sentimentVal: 86,
    sentimentColor: '#10B981',
    tags: ['Brand Loyalty', 'Tutorial Requests'],
  },
  {
    title: 'Product Tutorial #12',
    date: 'March 15, 2026',
    comments: 987,
    sentiment: 'Mixed',
    sentimentVal: 54,
    sentimentColor: '#F59E0B',
    tags: ['Sizing Questions', 'Complaints'],
  },
  {
    title: 'Brand Collab Announcement',
    date: 'March 10, 2026',
    comments: 3421,
    sentiment: 'Positive',
    sentimentVal: 68,
    sentimentColor: '#10B981',
    tags: ['High Volume', 'Questions'],
  },
];

const filterOptions = ['All', 'TikTok', 'This Month', 'High Sentiment', 'High Volume'];

export default function Reports() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showEmpty] = useState(false);

  return (
    <DashboardLayout title="Reports">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Reports</h1>
          <p className="text-slate-500 text-sm">Your saved analysis reports</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', boxShadow: '0 0 15px rgba(244,114,182,0.3)' }}
        >
          <Plus className="w-4 h-4" />
          New Report
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs" style={{ background: '#1A1A18', borderColor: '#2E2E2C', color: '#64748B' }}>
          <Filter className="w-3 h-3" />
          Filter
        </div>
        <div className="flex gap-2 flex-wrap">
          {filterOptions.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
              style={activeFilter === f ? {
                background: 'rgba(244,114,182,0.15)',
                borderColor: 'rgba(244,114,182,0.4)',
                color: '#FBCFE8',
              } : {
                background: 'transparent',
                borderColor: '#2E2E2C',
                color: '#64748B',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {showEmpty ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(244,114,182,0.1)', border: '1px solid rgba(244,114,182,0.2)' }}>
            <FileText className="w-8 h-8" style={{ color: '#F472B6' }} />
          </div>
          <h3 className="text-white text-lg font-semibold mb-2">No reports yet</h3>
          <p className="text-slate-500 text-sm mb-6 max-w-xs">Analyze a TikTok video and save the results to see your reports here.</p>
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)' }}
          >
            Analyze Your First Video
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reports.map((report, i) => (
            <div
              key={i}
              className="p-5 rounded-xl border transition-all"
              style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,114,182,0.3)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(244,114,182,0.08)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
            >
              {/* Thumbnail placeholder */}
              <div
                className="w-full h-32 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden"
                style={{ background: '#222220', border: '1px solid #2E2E2C' }}
              >
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(244,114,182,0.1), rgba(236,72,153,0.05))' }} />
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <TikTokIcon />
                  <span className="text-[10px] text-slate-600">TikTok Video</span>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-white font-semibold text-sm mb-2">{report.title}</h3>

              <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{report.date}</span>
                <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{report.comments.toLocaleString()} comments</span>
              </div>

              {/* Sentiment bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400">Sentiment</span>
                  <span className="font-medium" style={{ color: report.sentimentColor }}>{report.sentiment}</span>
                </div>
                <div className="w-full h-1.5 rounded-full" style={{ background: '#2E2E2C' }}>
                  <div className="h-1.5 rounded-full" style={{ width: `${report.sentimentVal}%`, background: report.sentimentColor }} />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {report.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: '#222220', color: '#64748B', border: '1px solid #2E2E2C' }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{ background: 'rgba(244,114,182,0.15)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.3)' }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open
                </button>
                <button
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border transition-all"
                  style={{ background: 'transparent', borderColor: '#2E2E2C', color: '#94A3B8' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,114,182,0.3)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; }}
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}