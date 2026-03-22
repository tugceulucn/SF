import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Camera, Check, Eye, EyeOff, AlertTriangle } from 'lucide-react';

export default function Account() {
  const [fullName, setFullName] = useState('Tugce Ulucan');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout title="Account">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Account</h1>
        <p className="text-slate-500 text-sm">Manage your personal information and security</p>
      </div>

      {/* Avatar section */}
      <div className="p-6 rounded-xl border mb-5" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <h3 className="text-white font-semibold text-sm mb-5">Profile Photo</h3>
        <div className="flex items-center gap-6">
          <div className="relative">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)' }}
            >
              TU
            </div>
            <button
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center border-2"
              style={{ background: '#2E2E2C', borderColor: '#1A1A18', color: '#94A3B8' }}
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <p className="text-white text-sm font-medium mb-1">Tugce Ulucan</p>
            <p className="text-slate-500 text-xs mb-3">tugce@signalflow.io</p>
            <button
              className="text-xs px-3 py-1.5 rounded-lg border font-medium transition-all"
              style={{ borderColor: '#2E2E2C', color: '#94A3B8', background: 'transparent' }}
            >
              Change Photo
            </button>
          </div>
        </div>
      </div>

      {/* Profile form */}
      <div className="p-6 rounded-xl border mb-5" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <h3 className="text-white font-semibold text-sm mb-5">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
              style={{ background: '#222220', border: '1px solid #2E2E2C' }}
              onFocus={e => { (e.target as HTMLElement).style.borderColor = '#F472B6'; (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(244,114,182,0.15)'; }}
              onBlur={e => { (e.target as HTMLElement).style.borderColor = '#2E2E2C'; (e.target as HTMLElement).style.boxShadow = 'none'; }}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value="tugce@signalflow.io"
                readOnly
                className="w-full px-4 py-3 pr-24 rounded-xl text-sm text-slate-400 outline-none"
                style={{ background: '#222220', border: '1px solid #2E2E2C' }}
              />
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] px-2 py-0.5 rounded-full font-medium"
                style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' }}
              >
                Verified
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Job Title</label>
            <input
              type="text"
              defaultValue="Content Strategist"
              className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
              style={{ background: '#222220', border: '1px solid #2E2E2C' }}
              onFocus={e => { (e.target as HTMLElement).style.borderColor = '#F472B6'; (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(244,114,182,0.15)'; }}
              onBlur={e => { (e.target as HTMLElement).style.borderColor = '#2E2E2C'; (e.target as HTMLElement).style.boxShadow = 'none'; }}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Company</label>
            <input
              type="text"
              defaultValue="SignalFlow"
              className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
              style={{ background: '#222220', border: '1px solid #2E2E2C' }}
              onFocus={e => { (e.target as HTMLElement).style.borderColor = '#F472B6'; (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(244,114,182,0.15)'; }}
              onBlur={e => { (e.target as HTMLElement).style.borderColor = '#2E2E2C'; (e.target as HTMLElement).style.boxShadow = 'none'; }}
            />
          </div>
        </div>
        <button
          onClick={handleSaveProfile}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all"
          style={{ background: 'linear-gradient(135deg, #F472B6, #EC4899)' }}
        >
          {saved ? <Check className="w-4 h-4" /> : null}
          {saved ? 'Saved!' : 'Save Profile'}
        </button>
      </div>

      {/* Security */}
      <div className="p-6 rounded-xl border mb-5" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
        <h3 className="text-white font-semibold text-sm mb-5">Security</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {[
            { label: 'Current Password', show: showCurrentPw, setShow: setShowCurrentPw, val: currentPw, setVal: setCurrentPw, placeholder: 'Enter current password' },
            { label: 'New Password', show: showNewPw, setShow: setShowNewPw, val: newPw, setVal: setNewPw, placeholder: 'Min. 8 characters' },
            { label: 'Confirm New Password', show: showConfirmPw, setShow: setShowConfirmPw, val: confirmPw, setVal: setConfirmPw, placeholder: 'Repeat new password' },
          ].map((field, i) => (
            <div key={i}>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">{field.label}</label>
              <div className="relative">
                <input
                  type={field.show ? 'text' : 'password'}
                  value={field.val}
                  onChange={e => field.setVal(e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full px-4 py-3 pr-11 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all"
                  style={{ background: '#222220', border: '1px solid #2E2E2C' }}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = '#F472B6'; (e.target as HTMLElement).style.boxShadow = '0 0 0 3px rgba(244,114,182,0.15)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = '#2E2E2C'; (e.target as HTMLElement).style.boxShadow = 'none'; }}
                />
                <button
                  type="button"
                  onClick={() => field.setShow(!field.show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {field.show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all border"
          style={{ borderColor: 'rgba(244,114,182,0.4)', color: '#FBCFE8', background: 'rgba(244,114,182,0.1)' }}
        >
          Update Password
        </button>
      </div>

      {/* Danger zone */}
      <div
        className="p-6 rounded-xl border"
        style={{ background: 'rgba(244,63,94,0.03)', borderColor: 'rgba(244,63,94,0.3)' }}
      >
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <h3 className="text-red-400 font-semibold text-sm">Danger Zone</h3>
        </div>
        <p className="text-slate-400 text-sm mb-4">
          Permanently delete your account and all associated data. This action cannot be undone. All your analyses, reports, and exports will be irreversibly removed.
        </p>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all"
          style={{ background: 'rgba(244,63,94,0.15)', color: '#FB7185', border: '1px solid rgba(244,63,94,0.4)' }}
        >
          Delete Account
        </button>
      </div>
    </DashboardLayout>
  );
}