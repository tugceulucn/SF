import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Zap, Video, BarChart3, Target, Download, FileText,
  Users, Briefcase, ShoppingBag, TrendingUp, ArrowRight, Check
} from 'lucide-react';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.78a4.85 4.85 0 01-1.02-.09z" />
  </svg>
);

const roleOptions = [
  { id: 'creator', icon: Video, label: 'Creator' },
  { id: 'brand', icon: Briefcase, label: 'Brand' },
  { id: 'marketer', icon: TrendingUp, label: 'Marketer' },
  { id: 'agency', icon: Users, label: 'Agency' },
  { id: 'ecommerce', icon: ShoppingBag, label: 'E-commerce' },
  { id: 'analyst', icon: BarChart3, label: 'Analyst' },
];

const goalOptions = [
  { id: 'analyze', icon: Video, label: 'Analyze TikTok Comments' },
  { id: 'painpoints', icon: Target, label: 'Discover Pain Points' },
  { id: 'content', icon: Zap, label: 'Find Content Ideas' },
  { id: 'track', icon: TrendingUp, label: 'Track Campaign Reactions' },
  { id: 'export', icon: Download, label: 'Export Data' },
  { id: 'reports', icon: FileText, label: 'Build Reports' },
];

const teamSizes = ['Just me', '2-5', '6-20', '20+'];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [workspaceName, setWorkspaceName] = useState('');
  const [teamSize, setTeamSize] = useState('Just me');

  const progressPercent = ((step - 1) / 2) * 100;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12 relative"
      style={{ background: '#111110' }}
    >
      {/* Line grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Glow */}
      <div className="fixed top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(244,114,182,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)' }}>
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white">SignalFlow</span>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">Step {step} of 3</span>
            <span className="text-xs text-slate-500">{Math.round(((step - 1) / 2) * 100)}% complete</span>
          </div>
          <div className="w-full h-1.5 rounded-full" style={{ background: '#2E2E2C' }}>
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%`, background: 'linear-gradient(90deg, #F472B6, #EC4899)' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            {['Your Role', 'Your Goal', 'Workspace'].map((label, i) => (
              <div key={label} className="flex items-center gap-1.5">
                <div
                  className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold"
                  style={{
                    background: step > i + 1 ? '#F472B6' : step === i + 1 ? 'rgba(244,114,182,0.3)' : '#2E2E2C',
                    color: step >= i + 1 ? '#FBCFE8' : '#475569',
                    border: step === i + 1 ? '1px solid rgba(244,114,182,0.6)' : '1px solid transparent',
                  }}
                >
                  {step > i + 1 ? <Check className="w-2.5 h-2.5 text-white" /> : i + 1}
                </div>
                <span className="text-[11px]" style={{ color: step === i + 1 ? '#FBCFE8' : '#475569' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl border p-8"
          style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
        >
          {/* Step 1 */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">What best describes you?</h2>
              <p className="text-slate-400 text-sm mb-8">We'll personalize your experience based on how you use SignalFlow.</p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {roleOptions.map(({ id, icon: Icon, label }) => {
                  const selected = selectedRole === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setSelectedRole(id)}
                      className="flex flex-col items-center gap-2.5 p-5 rounded-xl border transition-all"
                      style={{
                        background: selected ? 'rgba(244,114,182,0.15)' : 'rgba(255,255,255,0.02)',
                        borderColor: selected ? 'rgba(244,114,182,0.6)' : '#2E2E2C',
                        boxShadow: selected ? '0 0 20px rgba(244,114,182,0.15)' : 'none',
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: selected ? 'rgba(244,114,182,0.25)' : '#222220' }}
                      >
                        <Icon className="w-5 h-5" style={{ color: selected ? '#FBCFE8' : '#64748B' }} />
                      </div>
                      <span className="text-sm font-medium" style={{ color: selected ? '#FBCFE8' : '#94A3B8' }}>{label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => selectedRole && setStep(2)}
                disabled={!selectedRole}
                className="mt-8 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm transition-all"
                style={{
                  background: selectedRole ? 'linear-gradient(135deg, #F472B6, #EC4899)' : '#2E2E2C',
                  color: selectedRole ? 'white' : '#475569',
                  cursor: selectedRole ? 'pointer' : 'not-allowed',
                }}
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">What's your primary goal?</h2>
              <p className="text-slate-400 text-sm mb-8">Select the main outcome you want from SignalFlow.</p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {goalOptions.map(({ id, icon: Icon, label }) => {
                  const selected = selectedGoal === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setSelectedGoal(id)}
                      className="flex flex-col items-center gap-2.5 p-5 rounded-xl border transition-all"
                      style={{
                        background: selected ? 'rgba(244,114,182,0.15)' : 'rgba(255,255,255,0.02)',
                        borderColor: selected ? 'rgba(244,114,182,0.6)' : '#2E2E2C',
                        boxShadow: selected ? '0 0 20px rgba(244,114,182,0.15)' : 'none',
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: selected ? 'rgba(244,114,182,0.25)' : '#222220' }}
                      >
                        <Icon className="w-5 h-5" style={{ color: selected ? '#FBCFE8' : '#64748B' }} />
                      </div>
                      <span className="text-xs font-medium text-center" style={{ color: selected ? '#FBCFE8' : '#94A3B8' }}>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl text-sm font-medium border transition-all"
                  style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}
                >
                  Back
                </button>
                <button
                  onClick={() => selectedGoal && setStep(3)}
                  disabled={!selectedGoal}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm transition-all"
                  style={{
                    background: selectedGoal ? 'linear-gradient(135deg, #F472B6, #EC4899)' : '#2E2E2C',
                    color: selectedGoal ? 'white' : '#475569',
                    cursor: selectedGoal ? 'pointer' : 'not-allowed',
                  }}
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Set up your workspace</h2>
              <p className="text-slate-400 text-sm mb-8">You can change these settings any time from your dashboard.</p>

              {/* Workspace name */}
              <div className="mb-5">
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Workspace Name</label>
                <input
                  type="text"
                  value={workspaceName}
                  onChange={e => setWorkspaceName(e.target.value)}
                  placeholder="My Workspace"
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all"
                  style={{ background: '#222220', border: '1px solid #2E2E2C' }}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = '#F472B6'; (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(244,114,182,0.15)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = '#2E2E2C'; (e.target as HTMLElement).style.boxShadow = 'none'; }}
                />
              </div>

              {/* Team size */}
              <div className="mb-7">
                <label className="block text-xs font-medium text-slate-300 mb-3">Team Size</label>
                <div className="flex gap-2">
                  {teamSizes.map(size => {
                    const selected = teamSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setTeamSize(size)}
                        className="flex-1 py-2.5 rounded-lg text-xs font-medium border transition-all"
                        style={{
                          background: selected ? 'rgba(244,114,182,0.15)' : 'transparent',
                          borderColor: selected ? 'rgba(244,114,182,0.5)' : '#2E2E2C',
                          color: selected ? '#FBCFE8' : '#64748B',
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary platform */}
              <div className="mb-7">
                <label className="block text-xs font-medium text-slate-300 mb-3">Primary Platform</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'tiktok', label: 'TikTok', available: true, icon: <TikTokIcon /> },
                    { id: 'instagram', label: 'Instagram', available: false, icon: null },
                    { id: 'youtube', label: 'YouTube', available: false, icon: null },
                    { id: 'x', label: 'X / Twitter', available: false, icon: null },
                  ].map(platform => (
                    <div
                      key={platform.id}
                      className="flex items-center gap-3 p-3 rounded-xl border"
                      style={{
                        background: platform.available ? 'rgba(244,114,182,0.1)' : 'rgba(255,255,255,0.02)',
                        borderColor: platform.available ? 'rgba(244,114,182,0.4)' : '#2E2E2C',
                        opacity: platform.available ? 1 : 0.5,
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: platform.available ? 'rgba(244,114,182,0.2)' : '#222220' }}
                      >
                        {platform.icon ?? <div className="w-4 h-4 rounded bg-slate-700" />}
                      </div>
                      <div>
                        <div className="text-xs font-medium" style={{ color: platform.available ? '#FBCFE8' : '#475569' }}>{platform.label}</div>
                        {!platform.available && <div className="text-[10px] text-slate-600">Coming soon</div>}
                        {platform.available && <div className="text-[10px]" style={{ color: '#10B981' }}>Available now</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-xl text-sm font-medium border transition-all"
                  style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}
                >
                  Back
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm transition-all"
                  style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', boxShadow: '0 0 20px rgba(244,114,182,0.3)' }}
                >
                  Continue to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          By signing up you agree to our{' '}
          <a href="#" className="transition-colors" style={{ color: '#F472B6' }}>Terms</a>
          {' '}and{' '}
          <a href="#" className="transition-colors" style={{ color: '#F472B6' }}>Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}