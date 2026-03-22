import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import {
  Download, Search, Filter, Plus, FileText, HardDrive, Clock,
  MoreHorizontal, Trash2
} from 'lucide-react';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.78a4.85 4.85 0 01-1.02-.09z" />
  </svg>
);

const exports = [
  { name: 'summer_collection_comments.csv', type: 'CSV', source: 'Summer Collection Drop', comments: 2847, size: '1.2 MB', created: 'Mar 20, 2026' },
  { name: 'summer_collection_report.xlsx', type: 'XLSX', source: 'Summer Collection Drop', comments: 2847, size: '2.8 MB', created: 'Mar 20, 2026' },
  { name: 'behind_scenes_analysis.csv', type: 'CSV', source: 'Behind the Scenes Video', comments: 1203, size: '0.7 MB', created: 'Mar 18, 2026' },
  { name: 'tutorial_12_full_export.xlsx', type: 'XLSX', source: 'Product Tutorial #12', comments: 987, size: '1.9 MB', created: 'Mar 15, 2026' },
  { name: 'brand_collab_insights.csv', type: 'CSV', source: 'Brand Collab Announcement', comments: 3421, size: '1.8 MB', created: 'Mar 10, 2026' },
];

const statMini = [
  { label: 'Total Exports', value: '47', icon: Download, color: '#F472B6' },
  { label: 'Storage Used', value: '12.4 MB', icon: HardDrive, color: '#FBBF24' },
  { label: 'Last Export', value: '2h ago', icon: Clock, color: '#10B981' },
];

export default function Exports() {
  const [search, setSearch] = useState('');

  const filtered = exports.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.source.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Exports">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Exports</h1>
          <p className="text-slate-500 text-sm">Download and manage your exported data files</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', boxShadow: '0 0 15px rgba(244,114,182,0.3)' }}
        >
          <Plus className="w-4 h-4" />
          Create Export
        </button>
      </div>

      {/* Stat mini cards */}
      <div className="flex gap-4 mb-6">
        {statMini.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-4 rounded-xl border flex-1"
              style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${s.color}20` }}>
                <Icon className="w-4 h-4" style={{ color: s.color }} />
              </div>
              <div>
                <div className="text-white font-bold text-lg">{s.value}</div>
                <div className="text-slate-500 text-xs">{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search + filter */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="flex items-center gap-2 flex-1 max-w-sm px-3 py-2 rounded-lg border"
          style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
        >
          <Search className="w-4 h-4 text-slate-500 flex-shrink-0" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search exports..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
          />
        </div>
        <button
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs border"
          style={{ background: '#1A1A18', borderColor: '#2E2E2C', color: '#64748B' }}
        >
          <Filter className="w-3.5 h-3.5" />
          Filter
        </button>
        <div className="flex gap-2">
          {['All', 'CSV', 'XLSX'].map(type => (
            <button
              key={type}
              className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
              style={{ background: 'transparent', borderColor: '#2E2E2C', color: '#64748B' }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Exports table */}
      <div className="rounded-xl border overflow-hidden" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid #2E2E2C' }}>
                {['File Name', 'Type', 'Source', 'Comments', 'Size', 'Created', ''].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-slate-500 font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr
                  key={i}
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #2E2E2C' : 'none' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#222220', border: '1px solid #2E2E2C' }}>
                        <FileText className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                      <span className="text-white font-medium truncate max-w-[200px]">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={row.type === 'CSV' ? {
                        background: 'rgba(251,191,36,0.15)',
                        color: '#FCD34D',
                        border: '1px solid rgba(251,191,36,0.3)',
                      } : {
                        background: 'rgba(16,185,129,0.15)',
                        color: '#10B981',
                        border: '1px solid rgba(16,185,129,0.3)',
                      }}
                    >
                      {row.type}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <TikTokIcon />
                      <span className="truncate max-w-[150px]">{row.source}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-300">{row.comments.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-slate-400">{row.size}</td>
                  <td className="px-5 py-3.5 text-slate-500">{row.created}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <button
                        className="flex items-center gap-1 text-[11px] px-2.5 py-1.5 rounded-lg font-medium transition-all"
                        style={{ background: 'rgba(244,114,182,0.15)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.3)' }}
                      >
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                      <button className="text-slate-600 hover:text-red-400 transition-colors p-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500 text-sm">No exports match your search.</p>
        </div>
      )}
    </DashboardLayout>
  );
}