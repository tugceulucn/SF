import { Link } from 'react-router';
import { Zap, CheckCircle2 } from 'lucide-react';

export default function SignUp() {
  return (
    <div className="min-h-screen bg-[#111110] flex items-center justify-center px-4"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)`,
        backgroundSize: '40px 40px',
      }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(244,114,182,0.06)' }} />

      <div className="relative w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#F472B6,#EC4899)' }}>
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Trendlio</span>
        </Link>

        <div className="rounded-2xl border p-8" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <h1 className="text-2xl font-bold text-white mb-1 text-center">Create your account</h1>
          <p className="text-sm text-center mb-6" style={{ color: '#64748B' }}>Free 14-day trial · No credit card required</p>

          <div className="flex gap-2 mb-6">
            {['Advanced Analytics', 'Unlimited Exports', 'AI Insights'].map(f => (
              <span key={f} className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full flex-1 justify-center"
                style={{ background: 'rgba(244,114,182,0.1)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.2)' }}>
                <CheckCircle2 className="w-2.5 h-2.5" />{f}
              </span>
            ))}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#94A3B8' }}>First name</label>
                <input type="text" placeholder="Jane"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{ background: '#111110', border: '1px solid #2E2E2C', color: '#FFFFFF' }}
                  onFocus={e => { e.currentTarget.style.borderColor = 'rgba(244,114,182,0.5)'; }}
                  onBlur={e => { e.currentTarget.style.borderColor = '#2E2E2C'; }} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#94A3B8' }}>Last name</label>
                <input type="text" placeholder="Doe"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{ background: '#111110', border: '1px solid #2E2E2C', color: '#FFFFFF' }}
                  onFocus={e => { e.currentTarget.style.borderColor = 'rgba(244,114,182,0.5)'; }}
                  onBlur={e => { e.currentTarget.style.borderColor = '#2E2E2C'; }} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#94A3B8' }}>Email</label>
              <input type="email" placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: '#111110', border: '1px solid #2E2E2C', color: '#FFFFFF' }}
                onFocus={e => { e.currentTarget.style.borderColor = 'rgba(244,114,182,0.5)'; }}
                onBlur={e => { e.currentTarget.style.borderColor = '#2E2E2C'; }} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#94A3B8' }}>Password</label>
              <input type="password" placeholder="Min. 8 characters"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: '#111110', border: '1px solid #2E2E2C', color: '#FFFFFF' }}
                onFocus={e => { e.currentTarget.style.borderColor = 'rgba(244,114,182,0.5)'; }}
                onBlur={e => { e.currentTarget.style.borderColor = '#2E2E2C'; }} />
            </div>

            <Link to="/onboarding"
              className="block w-full py-3 rounded-xl text-sm font-semibold text-white text-center transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg,#F472B6,#EC4899)', boxShadow: '0 0 20px rgba(244,114,182,0.25)' }}>
              Create free account
            </Link>
          </div>

          <p className="text-[11px] text-center mt-4" style={{ color: '#475569' }}>
            By signing up you agree to our{' '}
            <Link to="/terms" className="hover:underline" style={{ color: '#F472B6' }}>Terms</Link>
            {' '}and{' '}
            <Link to="/privacy" className="hover:underline" style={{ color: '#F472B6' }}>Privacy Policy</Link>
          </p>
        </div>

        <p className="text-center mt-6 text-sm" style={{ color: '#475569' }}>
          Already have an account?{' '}
          <Link to="/signin" className="font-medium hover:underline" style={{ color: '#F472B6' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
