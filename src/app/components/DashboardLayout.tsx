import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  LayoutDashboard, Video, FileText, Users, Lightbulb,
  Download, Link2, CreditCard, Settings, ChevronDown,
  Bell, Search, Zap, LogOut, User, Globe, Moon, Sun, Languages
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
  { icon: Video, label: 'TikTok Analysis', path: '/dashboard/analysis', badge: 'Core' },
  { icon: FileText, label: 'Reports', path: '/dashboard/reports' },
  { icon: Users, label: 'Audience Signals', path: '/dashboard/audience' },
  { icon: Lightbulb, label: 'Content Ideas', path: '/dashboard/opportunities' },
  { icon: Download, label: 'Exports', path: '/dashboard/exports' },
  { icon: Link2, label: 'Connections', path: '/dashboard/connections' },
];

const bottomItems = [
  { icon: CreditCard, label: 'Billing', path: '/dashboard/billing' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
];

const languages = ['EN', 'TR', 'DE', 'FR', 'ES'];

interface Props {
  children: React.ReactNode;
  title?: string;
}

export default function DashboardLayout({ children, title }: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const [darkMode, setDarkMode] = useState(true);
  const langRef = useRef<HTMLDivElement>(null);

  // Close lang dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const dm = darkMode;

  // Theme tokens
  const bg = dm ? '#111110' : '#F5F5F3';
  const cardBg = dm ? '#1A1A18' : '#FFFFFF';
  const sidebarBg = dm ? 'rgba(26,26,24,0.97)' : 'rgba(250,250,248,0.98)';
  const topbarBg = dm ? 'rgba(17,17,16,0.9)' : 'rgba(255,255,255,0.9)';
  const border = dm ? '#2E2E2C' : '#E5E5E3';
  const textPrimary = dm ? '#FFFFFF' : '#1A1A18';
  const textSecondary = dm ? '#9CA3AF' : '#6B7280';
  const navActive = dm ? 'rgba(244,114,182,0.15)' : 'rgba(244,114,182,0.12)';
  const navActiveBorder = 'rgba(244,114,182,0.3)';
  const navActiveColor = dm ? '#FBCFE8' : '#DB2777';
  const navInactiveColor = dm ? '#9CA3AF' : '#6B7280';

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: bg }}>
      {/* Line Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          opacity: 0.4,
        }}
      />

      {/* Sidebar */}
      <aside
        className="relative z-20 flex flex-col w-60 flex-shrink-0 border-r"
        style={{
          background: sidebarBg,
          borderColor: border,
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b" style={{ borderColor: border }}>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)' }}
          >
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold tracking-tight" style={{ color: textPrimary }}>SignalFlow</span>
          <span
            className="ml-auto text-[10px] px-1.5 py-0.5 rounded font-semibold"
            style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8', border: '1px solid rgba(244,114,182,0.4)' }}
          >
            Pro
          </span>
        </div>

        {/* Main Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4" style={{ gap: '2px', display: 'flex', flexDirection: 'column' }}>
          {navItems.map(({ icon: Icon, label, path, badge }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                style={{
                  background: active ? navActive : 'transparent',
                  color: active ? navActiveColor : navInactiveColor,
                  border: active ? `1px solid ${navActiveBorder}` : '1px solid transparent',
                }}
                onMouseEnter={e => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
                    (e.currentTarget as HTMLElement).style.color = textPrimary;
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = navInactiveColor;
                  }
                }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {badge && (
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded font-semibold"
                    style={{ background: 'rgba(251,191,36,0.2)', color: '#FCD34D', border: '1px solid rgba(251,191,36,0.3)' }}
                  >
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}

          {/* Divider */}
          <div className="my-2 border-t" style={{ borderColor: border }} />

          {bottomItems.map(({ icon: Icon, label, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                style={{
                  background: active ? navActive : 'transparent',
                  color: active ? navActiveColor : navInactiveColor,
                  border: active ? `1px solid ${navActiveBorder}` : '1px solid transparent',
                }}
                onMouseEnter={e => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
                    (e.currentTarget as HTMLElement).style.color = textPrimary;
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = navInactiveColor;
                  }
                }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="px-3 pb-4 border-t pt-3" style={{ borderColor: border }}>
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
              style={{ color: textSecondary }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', color: 'white' }}
              >
                TU
              </div>
              <div className="flex-1 text-left overflow-hidden">
                <div className="text-xs font-medium truncate" style={{ color: textPrimary }}>Tugce Ulucan</div>
                <div className="text-[11px] truncate" style={{ color: textSecondary }}>tugce@signalflow.io</div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 flex-shrink-0" style={{ color: textSecondary }} />
            </button>

            {/* Dropdown */}
            {userMenuOpen && (
              <div
                className="absolute bottom-full left-0 right-0 mb-2 rounded-xl border shadow-2xl p-1 z-50"
                style={{ background: cardBg, borderColor: border, boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}
              >
                <div className="px-3 py-2 border-b mb-1" style={{ borderColor: border }}>
                  <div className="text-xs font-medium" style={{ color: textPrimary }}>Tugce Ulucan</div>
                  <div className="text-[11px]" style={{ color: textSecondary }}>tugce@signalflow.io</div>
                  <span className="inline-block mt-1 text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(244,114,182,0.2)', color: '#FBCFE8' }}>Pro Plan</span>
                </div>
                {[
                  { icon: User, label: 'Account', path: '/dashboard/account' },
                  { icon: CreditCard, label: 'Billing', path: '/dashboard/billing' },
                  { icon: Link2, label: 'Connections', path: '/dashboard/connections' },
                  { icon: Globe, label: 'Workspace', path: '/dashboard/workspace' },
                  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
                ].map(({ icon: Icon, label, path }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all"
                    style={{ color: textSecondary }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </Link>
                ))}
                {/* Dark/Light mode toggle */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all"
                  style={{ color: textSecondary }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  {darkMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  {darkMode ? 'Dark Mode' : 'Light Mode'}
                  <div
                    className="ml-auto w-7 h-4 rounded-full flex items-center px-0.5 transition-all"
                    style={{ background: darkMode ? '#F472B6' : '#E5E5E3' }}
                  >
                    <div className="w-3 h-3 rounded-full bg-white transition-all" style={{ marginLeft: darkMode ? 'auto' : '0' }} />
                  </div>
                </button>
                <div className="border-t my-1" style={{ borderColor: border }} />
                <button
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-red-400 transition-all"
                  onClick={() => { setUserMenuOpen(false); navigate('/signin'); }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header
          className="relative z-10 flex items-center gap-4 px-6 py-3 border-b flex-shrink-0"
          style={{ background: topbarBg, borderColor: border, backdropFilter: 'blur(20px)' }}
        >
          <div
            className="flex items-center gap-2 flex-1 max-w-xs px-3 py-1.5 rounded-lg border text-sm"
            style={{ background: dm ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', borderColor: border, color: textSecondary }}
          >
            <Search className="w-4 h-4" />
            <span className="text-xs">Search anything...</span>
            <span className="ml-auto text-[10px] px-1 py-0.5 rounded" style={{ background: border, color: textSecondary }}>⌘K</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {/* Language switcher */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all"
                style={{ background: 'transparent', borderColor: border, color: textSecondary }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                <Languages className="w-3.5 h-3.5" />
                {lang}
                <ChevronDown className="w-3 h-3" />
              </button>
              {langOpen && (
                <div
                  className="absolute top-full right-0 mt-1 rounded-xl border shadow-xl p-1 z-50 min-w-[80px]"
                  style={{ background: cardBg, borderColor: border, boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}
                >
                  {languages.map(l => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className="w-full text-left px-3 py-1.5 rounded-lg text-xs transition-all"
                      style={{
                        color: l === lang ? '#F472B6' : textSecondary,
                        background: l === lang ? 'rgba(244,114,182,0.1)' : 'transparent',
                      }}
                      onMouseEnter={e => { if (l !== lang) (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; }}
                      onMouseLeave={e => { if (l !== lang) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark/Light mode toggle in topbar */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all border"
              style={{ borderColor: border, color: textSecondary, background: 'transparent' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notification bell */}
            <button
              className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-all"
              style={{ color: textSecondary }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = dm ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: '#F472B6' }} />
            </button>

            {title && (
              <div className="text-xs border-l pl-3 ml-1" style={{ color: textSecondary, borderColor: border }}>
                {title}
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}