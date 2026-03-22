import { Routes, Route } from 'react-router';
import LandingPage from './pages/LandingPage';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import TikTokAnalysis from './pages/TikTokAnalysis';
import Reports from './pages/Reports';
import AudienceSignals from './pages/AudienceSignals';
import ContentOpportunities from './pages/ContentOpportunities';
import Exports from './pages/Exports';
import Connections from './pages/Connections';
import Billing from './pages/Billing';
import Account from './pages/Account';
import Settings from './pages/Settings';
import Workspace from './pages/Workspace';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/analysis" element={<TikTokAnalysis />} />
      <Route path="/dashboard/reports" element={<Reports />} />
      <Route path="/dashboard/audience" element={<AudienceSignals />} />
      <Route path="/dashboard/opportunities" element={<ContentOpportunities />} />
      <Route path="/dashboard/exports" element={<Exports />} />
      <Route path="/dashboard/connections" element={<Connections />} />
      <Route path="/dashboard/billing" element={<Billing />} />
      <Route path="/dashboard/account" element={<Account />} />
      <Route path="/dashboard/settings" element={<Settings />} />
      <Route path="/dashboard/workspace" element={<Workspace />} />
    </Routes>
  );
}
