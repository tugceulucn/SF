import DashboardLayout from '../components/DashboardLayout';
import { CreditCard, Download, Check, Zap } from 'lucide-react';

const usageBars = [
  { label: 'Comments Analyzed', used: 48291, total: 100000, usedLabel: '48,291', totalLabel: '100,000' },
  { label: 'Exports', used: 47, total: 999, usedLabel: '47', totalLabel: 'Unlimited' },
  { label: 'Saved Reports', used: 12, total: 999, usedLabel: '12', totalLabel: 'Unlimited' },
];

const comparisonPlans = [
  {
    name: 'Free',
    price: '$0',
    highlight: false,
    features: [
      { label: 'Analyses / month', val: '5' },
      { label: 'Comments / analysis', val: '500' },
      { label: 'Sentiment analysis', val: 'Basic' },
      { label: 'Intent detection', val: false },
      { label: 'Theme clustering', val: false },
      { label: 'CSV export', val: true },
      { label: 'XLSX export', val: false },
      { label: 'Saved reports', val: false },
      { label: 'API access', val: false },
      { label: 'Priority support', val: false },
    ],
  },
  {
    name: 'Pro',
    price: '$19/mo',
    highlight: true,
    features: [
      { label: 'Analyses / month', val: 'Unlimited' },
      { label: 'Comments / analysis', val: '10,000' },
      { label: 'Sentiment analysis', val: 'Advanced' },
      { label: 'Intent detection', val: true },
      { label: 'Theme clustering', val: true },
      { label: 'CSV export', val: true },
      { label: 'XLSX export', val: true },
      { label: 'Saved reports', val: true },
      { label: 'API access', val: false },
      { label: 'Priority support', val: true },
    ],
  },
  {
    name: 'Agency',
    price: '$49/mo',
    highlight: false,
    features: [
      { label: 'Analyses / month', val: 'Unlimited' },
      { label: 'Comments / analysis', val: '50,000' },
      { label: 'Sentiment analysis', val: 'Advanced' },
      { label: 'Intent detection', val: true },
      { label: 'Theme clustering', val: true },
      { label: 'CSV export', val: true },
      { label: 'XLSX export', val: true },
      { label: 'Saved reports', val: true },
      { label: 'API access', val: true },
      { label: 'Priority support', val: true },
    ],
  },
];

const paymentHistory = [
  { date: 'Mar 1, 2026', amount: '$19.00', status: 'Paid', invoice: 'INV-2026-003' },
  { date: 'Feb 1, 2026', amount: '$19.00', status: 'Paid', invoice: 'INV-2026-002' },
  { date: 'Jan 1, 2026', amount: '$19.00', status: 'Paid', invoice: 'INV-2026-001' },
];

export default function Billing() {
  return (
    <DashboardLayout title="Billing">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Billing</h1>
        <p className="text-slate-500 text-sm">Manage your subscription and payment details</p>
      </div>

      {/* Current plan card */}
      <div
        className="p-6 rounded-xl border mb-6 relative overflow-hidden"
        style={{ background: '#1A1A18', borderColor: 'rgba(244,114,182,0.4)', boxShadow: '0 0 40px rgba(244,114,182,0.08)' }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(244,114,182,0.06), rgba(236,72,153,0.04))' }} />
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4" style={{ color: '#FBCFE8' }} />
                <h3 className="text-white font-bold text-lg">Pro Plan</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.4)' }}>
                  Active
                </span>
              </div>
              <p className="text-2xl font-bold text-white">$19<span className="text-slate-400 text-base font-normal">/month</span></p>
              <p className="text-slate-400 text-sm mt-1">Next billing: <span className="text-white">April 21, 2026</span></p>
            </div>
            <div className="flex gap-2">
              <button
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all"
                style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)' }}
              >
                Manage Plan
              </button>
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium border transition-all"
                style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}
              >
                Cancel
              </button>
            </div>
          </div>

          {/* Usage bars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {usageBars.map((bar, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <span className="text-slate-400">{bar.label}</span>
                  <span className="text-white font-medium">{bar.usedLabel} <span className="text-slate-500">/ {bar.totalLabel}</span></span>
                </div>
                <div className="w-full h-2 rounded-full" style={{ background: '#2E2E2C' }}>
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${Math.min((bar.used / bar.total) * 100, 100)}%`,
                      background: bar.used / bar.total > 0.8 ? '#F43F5E' : 'linear-gradient(90deg, #F472B6, #EC4899)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Plan comparison */}
      <div className="mb-6 rounded-xl border overflow-hidden" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="px-5 py-4 border-b" style={{ borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm">Plan Comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid #2E2E2C' }}>
                <th className="px-5 py-4 text-left text-slate-500 font-medium w-48">Feature</th>
                {comparisonPlans.map(plan => (
                  <th key={plan.name} className="px-5 py-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className="font-bold text-sm"
                        style={{ color: plan.highlight ? '#FBCFE8' : '#CBD5E1' }}
                      >
                        {plan.name}
                      </span>
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded-full"
                        style={plan.highlight ? {
                          background: 'rgba(244,114,182,0.2)',
                          color: '#FBCFE8',
                        } : {
                          color: '#64748B',
                        }}
                      >
                        {plan.price}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonPlans[0].features.map((feat, fi) => (
                <tr key={fi} style={{ borderBottom: fi < comparisonPlans[0].features.length - 1 ? '1px solid #2E2E2C' : 'none' }}>
                  <td className="px-5 py-3 text-slate-400">{feat.label}</td>
                  {comparisonPlans.map(plan => {
                    const val = plan.features[fi].val;
                    return (
                      <td key={plan.name} className="px-5 py-3 text-center">
                        {typeof val === 'boolean' ? (
                          val ? (
                            <Check className="w-4 h-4 mx-auto" style={{ color: plan.highlight ? '#FBCFE8' : '#10B981' }} />
                          ) : (
                            <span className="text-slate-700">—</span>
                          )
                        ) : (
                          <span style={{ color: plan.highlight ? '#E2E8F0' : '#94A3B8' }}>{val}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment history */}
      <div className="rounded-xl border overflow-hidden" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm">Payment History</h3>
          <button className="text-xs transition-colors" style={{ color: '#F472B6' }}>Download All</button>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr style={{ borderBottom: '1px solid #2E2E2C' }}>
              {['Date', 'Amount', 'Status', 'Invoice'].map(h => (
                <th key={h} className="px-5 py-3 text-left text-slate-500 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paymentHistory.map((row, i) => (
              <tr
                key={i}
                style={{ borderBottom: i < paymentHistory.length - 1 ? '1px solid #2E2E2C' : 'none' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                <td className="px-5 py-3.5 text-slate-300">{row.date}</td>
                <td className="px-5 py-3.5 text-white font-medium">{row.amount}</td>
                <td className="px-5 py-3.5">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' }}>
                    {row.status}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button className="flex items-center gap-1 transition-colors" style={{ color: '#F472B6' }}>
                    <Download className="w-3 h-3" />
                    {row.invoice}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment method */}
      <div className="mt-5 p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-7 rounded flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
              <CreditCard className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-white text-sm font-medium">Visa ending in 4242</div>
              <div className="text-slate-500 text-xs">Expires 12/2028</div>
            </div>
          </div>
          <button
            className="text-xs font-medium px-3 py-1.5 rounded-lg border transition-all"
            style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}
          >
            Update Payment Method
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}