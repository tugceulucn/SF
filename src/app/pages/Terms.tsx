import { Link } from 'react-router';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-4 pb-3 border-b border-white/10">{title}</h2>
      <div className="text-gray-400 leading-relaxed space-y-4">{children}</div>
    </div>
  );
}

export default function Terms() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Grid background */}
      <div
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#FFB4B4]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFB4B4] flex items-center justify-center">
              <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
            </div>
            <span className="text-xl font-bold">Trendlio</span>
          </Link>
          <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="relative max-w-3xl mx-auto px-6 pt-32 pb-24">
        <div className="mb-12">
          <span className="inline-block text-xs text-[#FFB4B4] uppercase tracking-widest border border-[#FFB4B4]/30 bg-[#FFB4B4]/5 px-4 py-2 rounded-full font-medium mb-6">
            Legal
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-gray-500 text-sm">Last updated: March 22, 2026</p>
        </div>

        <Section title="1. Description of the Service">
          <p>
            Trendlio ("we," "us," or "our") provides a web-based platform that enables TikTok content
            creators to export comment data from TikTok videos into structured, spreadsheet-ready formats
            such as CSV and Excel. Our service includes comment extraction, data structuring, and file
            download functionality.
          </p>
          <p>
            By accessing or using Trendlio, you ("User") agree to be bound by these Terms of Service.
            If you do not agree with any part of these terms, please do not use our service. These terms
            apply to all visitors, users, and others who access the platform.
          </p>
          <p>
            Trendlio is not affiliated with, endorsed by, or officially connected to TikTok or ByteDance Ltd.
            We access publicly available TikTok data only as permitted by TikTok's developer policies.
          </p>
        </Section>

        <Section title="2. Eligibility">
          <p>
            You must be at least 18 years of age to use Trendlio. By using our service, you represent
            and warrant that you meet this age requirement and have the legal capacity to enter into these
            Terms of Service.
          </p>
          <p>
            If you are using Trendlio on behalf of a company or organization, you represent that you
            have the authority to bind that entity to these terms.
          </p>
        </Section>

        <Section title="3. User Responsibilities">
          <p>By using Trendlio, you agree to the following:</p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li>Provide accurate and complete information when creating an account.</li>
            <li>Keep your account credentials secure and not share them with others.</li>
            <li>Use the service only for lawful purposes consistent with these Terms.</li>
            <li>Not use exported comment data to harass, stalk, or harm individuals.</li>
            <li>Not attempt to scrape, reverse-engineer, or exploit the Trendlio platform.</li>
            <li>Not upload malicious code, spam, or unlawful content.</li>
            <li>Comply with TikTok's Terms of Service and Community Guidelines at all times.</li>
            <li>Not resell, redistribute, or sublicense access to Trendlio without written consent.</li>
            <li>Only export comments from public TikTok videos you are permitted to access.</li>
          </ul>
          <p>
            You are solely responsible for all activity that occurs under your account. We reserve the
            right to suspend or terminate accounts that violate these responsibilities without prior notice.
          </p>
        </Section>

        <Section title="4. Data Usage Disclaimer">
          <p>
            Trendlio accesses and processes publicly available TikTok comment data strictly for the
            purpose of providing you with structured, downloadable exports. We do not claim ownership
            over the comment data extracted from TikTok videos.
          </p>
          <p>
            Data exported through Trendlio is provided for your personal or business use only.
            You agree not to use this data in any manner that violates applicable laws, including data
            protection regulations, privacy laws, or TikTok's own Terms of Service.
          </p>
          <p>
            We do not sell your export history or personal data to third parties. Aggregated,
            anonymized usage statistics may be used internally to improve our service. For full
            details, please review our Privacy Policy.
          </p>
        </Section>

        <Section title="5. Subscription and Payments">
          <p>
            Trendlio offers a free tier with limited daily exports and paid subscription plans
            for unlimited access. Paid plans are billed monthly or annually as selected at purchase.
            All fees are in US dollars and non-refundable except as required by law.
          </p>
          <p>
            We reserve the right to modify pricing at any time with at least 14 days' advance notice
            for existing subscribers. Continued use after a price change constitutes acceptance of
            the new pricing.
          </p>
          <p>
            You may cancel your subscription at any time. Cancellation takes effect at the end of
            the current billing period. No partial refunds are issued for unused time.
          </p>
        </Section>

        <Section title="6. Intellectual Property">
          <p>
            The Trendlio platform — including its design, code, features, and branding — is the
            exclusive property of Trendlio and protected by applicable intellectual property laws.
            You may not copy, modify, or distribute any part of the service without our prior written
            permission.
          </p>
          <p>
            Data you export (your TikTok comment datasets) remains yours. We claim no intellectual
            property rights over the comment data derived from TikTok videos.
          </p>
        </Section>

        <Section title="7. Limitation of Liability">
          <p>
            To the fullest extent permitted by applicable law, Trendlio and its officers, directors,
            employees, and agents shall not be liable for any indirect, incidental, special, consequential,
            or punitive damages arising from:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li>Your use of or inability to use the service.</li>
            <li>Unauthorized access to your account or personal information.</li>
            <li>Any service interruption or discontinuation of features.</li>
            <li>Actions by TikTok that affect API access or comment availability.</li>
            <li>Inaccuracies or incompleteness in exported comment data.</li>
            <li>Loss of data due to technical failures beyond our reasonable control.</li>
          </ul>
          <p>
            In no event shall our total liability to you exceed the total fees paid to us in the
            12 months preceding the claim. Some jurisdictions do not allow certain liability limitations,
            so these may not fully apply to you.
          </p>
        </Section>

        <Section title="8. Disclaimer of Warranties">
          <p>
            Trendlio is provided on an "as is" and "as available" basis without warranties of any
            kind, express or implied, including but not limited to warranties of merchantability,
            fitness for a particular purpose, or non-infringement. We do not guarantee that the
            service will be uninterrupted, error-free, or that results will be complete or accurate.
          </p>
        </Section>

        <Section title="9. Termination">
          <p>
            We may suspend or terminate your access to Trendlio at any time, with or without notice,
            for conduct that violates these Terms or is harmful to other users, the platform, or third
            parties. You may terminate your account at any time by contacting us.
          </p>
        </Section>

        <Section title="10. Changes to These Terms">
          <p>
            We reserve the right to update these Terms of Service at any time. We will notify you of
            material changes by posting the updated terms on this page with a revised effective date,
            and where appropriate, by email. Continued use of Trendlio after changes take effect
            constitutes acceptance of the revised terms.
          </p>
        </Section>

        <Section title="11. Governing Law">
          <p>
            These Terms shall be governed by and construed in accordance with applicable laws, without
            regard to conflict of law provisions. Any disputes arising under these Terms shall be
            resolved through binding arbitration or the applicable courts.
          </p>
        </Section>

        <Section title="12. Contact Information">
          <p>If you have any questions about these Terms of Service, please contact us:</p>
          <div className="bg-zinc-900/60 border border-[#FFB4B4]/20 rounded-xl p-6 mt-4">
            <p className="font-semibold text-white mb-3">Trendlio</p>
            <p>Legal inquiries: <a href="mailto:legal@trendlio.app" className="text-[#FFB4B4] hover:underline">legal@trendlio.app</a></p>
            <p>General support: <a href="mailto:hello@trendlio.app" className="text-[#FFB4B4] hover:underline">hello@trendlio.app</a></p>
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-8 px-6">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <span>© 2024 Trendlio. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-[#FFB4B4]">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
