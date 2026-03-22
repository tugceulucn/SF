import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Globe, Calendar, Send, ChevronDown, Crown, Shield, User as UserIcon } from 'lucide-react';

const members = [
  {
    initials: 'TU',
    name: 'Tugce Ulucan',
    email: 'tugce@signalflow.io',
    role: 'Owner',
    status: 'Active',
    color: 'linear-gradient(135deg, #F472B6, #EC4899)',
  },
  {
    initials: 'BS',
    name: 'Berkay Smith',
    email: 'berkay@signalflow.io',
    role: 'Admin',
    status: 'Active',
    color: 'linear-gradient(135deg, #FBBF24, #F59E0B)',
  },
  {
    initials: 'MK',
    name: 'Mia Kim',
    email: 'mia@signalflow.io',
    role: 'Member',
    status: 'Active',
    color: 'linear-gradient(135deg, #10B981, #059669)',
  },
];

const roles = [
  {
    title: 'Owner',
    icon: Crown,
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.15)',
    desc: 'Full control over the workspace. Can delete workspace, manage billing, and remove members.',
  },
  {
    title: 'Admin',
    icon: Shield,
    color: '#FBCFE8',
    bg: 'rgba(244,114,182,0.15)',
    desc: 'Can manage members, connect platforms, and access all analyses and reports.',
  },
  {
    title: 'Member',
    icon: UserIcon,
    color: '#94A3B8',
    bg: 'rgba(148,163,184,0.1)',
    desc: 'Can create analyses, view reports, and export data. Cannot manage team members.',
  },
];

export default function Workspace() {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Member');
  const [sent, setSent] = useState(false);

  const handleInvite = () => {
    if (!inviteEmail) return;
    setSent(true);
    setInviteEmail('');
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <DashboardLayout title="Workspace">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Workspace</h1>
        <p className="text-slate-500 text-sm">Manage your team and workspace settings</p>
      </div>

      {/* Workspace info card */}
      <div className="p-5 rounded-xl border mb-5" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <h3 className="text-white font-semibold text-sm mb-4">Workspace Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)' }}>
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-0.5">Workspace Name</div>
              <div className="text-white font-semibold text-sm">My Workspace</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(244,114,182,0.2)' }}>
              <Crown className="w-5 h-5" style={{ color: '#FBCFE8' }} />
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-0.5">Plan</div>
              <div className="flex items-center gap-2">
                <span className="text-white font-semibold text-sm">Pro</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8' }}>Active</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(251,191,36,0.15)' }}>
              <Calendar className="w-5 h-5" style={{ color: '#FCD34D' }} />
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-0.5">Created</div>
              <div className="text-white font-semibold text-sm">January 1, 2026</div>
            </div>
          </div>
        </div>
      </div>

      {/* Invite member */}
      <div className="p-5 rounded-xl border mb-5" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <h3 className="text-white font-semibold text-sm mb-4">Invite Team Member</h3>
        <div className="flex gap-3">
          <input
            type="email"
            value={inviteEmail}
            onChange={e => setInviteEmail(e.target.value)}
            placeholder="colleague@company.com"
            className="flex-1 px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all"
            style={{ background: '#222220', border: '1px solid #2E2E2C' }}
            onFocus={e => { (e.target as HTMLElement).style.borderColor = '#F472B6'; (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(244,114,182,0.15)'; }}
            onBlur={e => { (e.target as HTMLElement).style.borderColor = '#2E2E2C'; (e.target as HTMLElement).style.boxShadow = 'none'; }}
          />
          <div className="relative">
            <select
              value={inviteRole}
              onChange={e => setInviteRole(e.target.value)}
              className="appearance-none px-4 py-3 pr-8 rounded-xl text-sm text-white outline-none"
              style={{ background: '#222220', border: '1px solid #2E2E2C', color: '#CBD5E1' }}
            >
              <option value="Member" style={{ background: '#1A1A18' }}>Member</option>
              <option value="Admin" style={{ background: '#1A1A18' }}>Admin</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>
          <button
            onClick={handleInvite}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all flex-shrink-0"
            style={sent ? {
              background: 'rgba(16,185,129,0.2)',
              color: '#10B981',
              border: '1px solid rgba(16,185,129,0.4)',
            } : {
              background: 'linear-gradient(135deg, #F472B6, #EC4899)',
            }}
          >
            <Send className="w-4 h-4" />
            {sent ? 'Invite Sent!' : 'Send Invite'}
          </button>
        </div>
      </div>

      {/* Team members table */}
      <div className="mb-5 rounded-xl border overflow-hidden" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#2E2E2C' }}>
          <h3 className="text-white font-semibold text-sm">Team Members</h3>
          <span className="text-xs text-slate-500">{members.length} members</span>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr style={{ borderBottom: '1px solid #2E2E2C' }}>
              {['Member', 'Email', 'Role', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-5 py-3 text-left text-slate-500 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {members.map((m, i) => (
              <tr
                key={i}
                style={{ borderBottom: i < members.length - 1 ? '1px solid #2E2E2C' : 'none' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: m.color }}
                    >
                      {m.initials}
                    </div>
                    <span className="text-white font-medium">{m.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-400">{m.email}</td>
                <td className="px-5 py-3.5">
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                    style={
                      m.role === 'Owner'
                        ? { background: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.3)' }
                        : m.role === 'Admin'
                        ? { background: 'rgba(244,114,182,0.15)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.3)' }
                        : { background: '#2E2E2C', color: '#94A3B8' }
                    }
                  >
                    {m.role}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="flex items-center gap-1.5 text-xs" style={{ color: '#10B981' }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#10B981' }} />
                    {m.status}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  {m.role !== 'Owner' ? (
                    <div className="flex items-center gap-2">
                      <button className="text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-white/5">
                        Change Role
                      </button>
                      <button className="text-xs text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded hover:bg-red-500/10">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <span className="text-slate-600 text-xs">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Roles explanation */}
      <div>
        <h3 className="text-white font-semibold text-sm mb-4">Role Permissions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roles.map((role, i) => {
            const Icon = role.icon;
            return (
              <div
                key={i}
                className="p-5 rounded-xl border"
                style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: role.bg }}>
                    <Icon className="w-4 h-4" style={{ color: role.color }} />
                  </div>
                  <span className="font-semibold text-sm" style={{ color: role.color }}>{role.title}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{role.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}