import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Monitor, Bell, Globe, Database, Save } from 'lucide-react';

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="relative w-10 h-6 rounded-full flex items-center px-0.5 transition-all flex-shrink-0"
      style={{ background: on ? '#F472B6' : '#2E2E2C' }}
    >
      <div
        className="w-5 h-5 rounded-full bg-white shadow transition-all"
        style={{ transform: on ? 'translateX(16px)' : 'translateX(0)' }}
      />
    </button>
  );
}

function SettingRow({ label, desc, on, onToggle }: { label: string; desc?: string; on: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex-1 pr-8">
        <div className="text-sm text-white font-medium">{label}</div>
        {desc && <div className="text-xs text-slate-500 mt-0.5">{desc}</div>}
      </div>
      <Toggle on={on} onToggle={onToggle} />
    </div>
  );
}

export default function Settings() {
  const [settings, setSettings] = useState({
    darkMode: true,
    compactView: false,
    reduceAnimations: false,
    emailDigests: true,
    analysisComplete: true,
    weeklySummary: true,
    productUpdates: false,
    autoDeleteExports: false,
  });
  const [language, setLanguage] = useState('English');
  const [exportFormat, setExportFormat] = useState('CSV');
  const [saved, setSaved] = useState(false);

  const toggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout title="Settings">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-slate-500 text-sm">Customize your SignalFlow experience</p>
      </div>

      <div className="space-y-4">
        {/* Appearance */}
        <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <div className="flex items-center gap-2 mb-1">
            <Monitor className="w-4 h-4" style={{ color: '#FBCFE8' }} />
            <h3 className="text-white font-semibold text-sm">Appearance</h3>
          </div>
          <p className="text-slate-500 text-xs mb-2">Customize how SignalFlow looks for you</p>
          <div className="divide-y" style={{ borderColor: '#2E2E2C' }}>
            <SettingRow
              label="Dark Mode"
              desc="Use the dark color scheme throughout the app"
              on={settings.darkMode}
              onToggle={() => toggle('darkMode')}
            />
            <SettingRow
              label="Compact View"
              desc="Reduce spacing in tables and lists for denser information"
              on={settings.compactView}
              onToggle={() => toggle('compactView')}
            />
            <SettingRow
              label="Reduce Animations"
              desc="Minimize motion effects for accessibility or performance"
              on={settings.reduceAnimations}
              onToggle={() => toggle('reduceAnimations')}
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <div className="flex items-center gap-2 mb-1">
            <Bell className="w-4 h-4" style={{ color: '#FBCFE8' }} />
            <h3 className="text-white font-semibold text-sm">Notifications</h3>
          </div>
          <p className="text-slate-500 text-xs mb-2">Choose what you want to be notified about</p>
          <div className="divide-y" style={{ borderColor: '#2E2E2C' }}>
            <SettingRow
              label="Email Digests"
              desc="Receive a weekly digest of your analysis highlights"
              on={settings.emailDigests}
              onToggle={() => toggle('emailDigests')}
            />
            <SettingRow
              label="Analysis Complete"
              desc="Get notified when a TikTok analysis finishes processing"
              on={settings.analysisComplete}
              onToggle={() => toggle('analysisComplete')}
            />
            <SettingRow
              label="Weekly Summary"
              desc="Receive a summary of your audience signals every Monday"
              on={settings.weeklySummary}
              onToggle={() => toggle('weeklySummary')}
            />
            <SettingRow
              label="Product Updates"
              desc="News about new features and improvements to SignalFlow"
              on={settings.productUpdates}
              onToggle={() => toggle('productUpdates')}
            />
          </div>
        </div>

        {/* Language */}
        <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4" style={{ color: '#FBCFE8' }} />
            <h3 className="text-white font-semibold text-sm">Language & Region</h3>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Interface Language</label>
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className="w-full max-w-xs px-4 py-3 rounded-xl text-sm text-white outline-none appearance-none"
              style={{ background: '#222220', border: '1px solid #2E2E2C' }}
            >
              {['English', 'Spanish', 'French', 'German', 'Portuguese', 'Turkish'].map(lang => (
                <option key={lang} value={lang} style={{ background: '#1A1A18' }}>{lang}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Data */}
        <div className="p-5 rounded-xl border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <div className="flex items-center gap-2 mb-1">
            <Database className="w-4 h-4" style={{ color: '#FBCFE8' }} />
            <h3 className="text-white font-semibold text-sm">Data & Exports</h3>
          </div>
          <p className="text-slate-500 text-xs mb-2">Control how your data is stored and exported</p>

          <div className="divide-y mb-5" style={{ borderColor: '#2E2E2C' }}>
            <SettingRow
              label="Auto-delete Old Exports"
              desc="Automatically remove exports older than 90 days to save storage"
              on={settings.autoDeleteExports}
              onToggle={() => toggle('autoDeleteExports')}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-3">Default Export Format</label>
            <div className="flex gap-3">
              {['CSV', 'XLSX'].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => setExportFormat(fmt)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all"
                  style={exportFormat === fmt ? {
                    background: 'rgba(244,114,182,0.15)',
                    borderColor: 'rgba(244,114,182,0.4)',
                    color: '#FBCFE8',
                  } : {
                    background: 'transparent',
                    borderColor: '#2E2E2C',
                    color: '#64748B',
                  }}
                >
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: exportFormat === fmt ? '#F472B6' : '#374151' }}
                  >
                    {exportFormat === fmt && <div className="w-2 h-2 rounded-full" style={{ background: '#F472B6' }} />}
                  </div>
                  {fmt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Save button */}
      <div className="mt-6">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all"
          style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)', boxShadow: '0 0 20px rgba(244,114,182,0.3)' }}
        >
          <Save className="w-4 h-4" />
          {saved ? 'Settings Saved!' : 'Save Settings'}
        </button>
      </div>
    </DashboardLayout>
  );
}