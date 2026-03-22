import { Link } from 'react-router';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-4 pb-3 border-b border-white/10">{title}</h2>
      <div className="text-gray-400 leading-relaxed space-y-4">{children}</div>
    </div>
  );
}

export default function Privacy() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-500 text-sm">Last updated: March 22, 2026</p>
        </div>

        <p className="text-gray-400 leading-relaxed mb-10">
          At Trendlio, your privacy matters. This Privacy Policy explains how we collect, use,
          store, and protect your information when you use our platform. By using Trendlio, you
          agree to the practices described below.
        </p>

        <Section title="1. What Data We Collect">
          <p>We collect the following categories of information:</p>

          <h3 className="text-white font-semibold mt-5 mb-2">Account Information</h3>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Name and email address when you register.</li>
            <li>Password, stored in hashed/encrypted form — we never store plaintext passwords.</li>
            <li>Payment information, processed securely through our third-party payment provider.</li>
          </ul>

          <h3 className="text-white font-semibold mt-5 mb-2">TikTok Account Data</h3>
          <p>When you connect your TikTok account (if applicable), we access and store:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>TikTok user ID, display name, and profile picture.</li>
            <li>Video metadata: titles, view counts, like counts, comment counts, share counts.</li>
            <li>Comment data from your videos: text, username, likes, and timestamps.</li>
          </ul>

          <h3 className="text-white font-semibold mt-5 mb-2">Analytics and Usage Data</h3>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Pages visited and features used within the Trendlio dashboard.</li>
            <li>IP address, browser type, device type, and operating system.</li>
            <li>Session duration and referral URLs.</li>
          </ul>

          <h3 className="text-white font-semibold mt-5 mb-2">User Interactions</h3>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Support messages and tickets submitted to our team.</li>
            <li>Feedback and survey responses submitted voluntarily.</li>
            <li>Export history (which datasets you exported and when).</li>
          </ul>
        </Section>

        <Section title="2. How We Use Your Data">
          <p>We use the data we collect for the following purposes:</p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li>
              <strong className="text-white">Providing the service:</strong> To process your export
              requests, generate downloadable files, and operate the platform.
            </li>
            <li>
              <strong className="text-white">Account management:</strong> To authenticate your
              identity, manage your subscription, and process payments.
            </li>
            <li>
              <strong className="text-white">Communications:</strong> To send service-related emails
              including account confirmations, billing notices, and product updates. You can opt out
              of marketing emails at any time.
            </li>
            <li>
              <strong className="text-white">Customer support:</strong> To respond to your inquiries
              and resolve issues.
            </li>
            <li>
              <strong className="text-white">Product improvement:</strong> To analyze aggregated,
              anonymized usage patterns and improve Trendlio. We do not use your personal TikTok
              content for AI training without explicit consent.
            </li>
            <li>
              <strong className="text-white">Legal compliance:</strong> To comply with applicable
              laws and respond to lawful requests from public authorities.
            </li>
          </ul>
        </Section>

        <Section title="3. Data Storage and Security">
          <p>
            We store your data on secure cloud infrastructure with industry-standard encryption at
            rest (AES-256) and in transit (TLS/SSL). We implement access controls, authentication
            requirements, and regular security reviews to protect your information.
          </p>
          <p>
            We retain your data for as long as your account is active or as needed to provide the
            service. If you delete your account, we will delete or anonymize your personal data
            within 30 days, except where retention is required by law.
          </p>
          <p>
            While we take all reasonable steps to protect your data, no security system is
            completely impenetrable. In the event of a breach affecting your personal information,
            we will notify you as required by applicable law.
          </p>
        </Section>

        <Section title="4. Cookies and Tracking">
          <p>
            Trendlio uses cookies and similar technologies to maintain your session, remember
            preferences, and understand how the service is used:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li><strong className="text-white">Essential cookies:</strong> Required for the service to function (e.g., login sessions).</li>
            <li><strong className="text-white">Analytics cookies:</strong> Help us understand how users interact with Trendlio.</li>
            <li><strong className="text-white">Preference cookies:</strong> Remember your settings and display choices.</li>
          </ul>
          <p>
            You can control cookie settings through your browser. Note that disabling certain cookies
            may affect service functionality.
          </p>
        </Section>

        <Section title="5. Third-Party Services">
          <p>
            Trendlio relies on the following third-party services. Each operates under its own
            privacy policy:
          </p>

          <h3 className="text-white font-semibold mt-5 mb-2">TikTok API</h3>
          <p>
            We use the official TikTok for Developers API to access publicly available comment data.
            We only access data that TikTok makes available through its approved developer program.
            You can revoke any granted permissions from your TikTok account settings at any time.
          </p>

          <h3 className="text-white font-semibold mt-5 mb-2">Payment Processing</h3>
          <p>
            Payments are processed by a PCI-DSS compliant payment provider. We do not store full
            credit card numbers on our servers. All payment data is handled securely by the provider.
          </p>

          <h3 className="text-white font-semibold mt-5 mb-2">Analytics and Infrastructure</h3>
          <p>
            We use analytics and hosting providers to operate and monitor our service. These providers
            process data on our behalf under strict agreements and are prohibited from using your data
            for their own purposes.
          </p>
          <p>
            We do not sell your personal data to any third party for advertising or marketing.
          </p>
        </Section>

        <Section title="6. Data Sharing">
          <p>We do not sell or rent your personal information. We may share your data only in these cases:</p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li><strong className="text-white">Service providers:</strong> Trusted vendors who help us operate the platform, bound by confidentiality agreements.</li>
            <li><strong className="text-white">Legal requirements:</strong> When required by law, court order, or governmental authority.</li>
            <li><strong className="text-white">Business transfers:</strong> In connection with a merger or acquisition. We will notify you in advance.</li>
            <li><strong className="text-white">With your consent:</strong> For any other purpose with your explicit approval.</li>
          </ul>
        </Section>

        <Section title="7. Your Rights">
          <p>Depending on your location, you may have the following rights regarding your personal data:</p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li><strong className="text-white">Access:</strong> Request a copy of the personal data we hold about you.</li>
            <li><strong className="text-white">Rectification:</strong> Request correction of inaccurate or incomplete data.</li>
            <li><strong className="text-white">Deletion:</strong> Request deletion of your personal data ("right to be forgotten").</li>
            <li><strong className="text-white">Portability:</strong> Request your data in a structured, machine-readable format.</li>
            <li><strong className="text-white">Objection:</strong> Object to our processing in certain circumstances.</li>
            <li><strong className="text-white">Withdraw consent:</strong> Disconnect your TikTok account and revoke data access at any time.</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at the email below. We will respond within 30 days.
          </p>
        </Section>

        <Section title="8. Children's Privacy">
          <p>
            Trendlio is not directed at individuals under 18. We do not knowingly collect personal
            information from minors. If you believe we have inadvertently collected such information,
            contact us immediately and we will delete it promptly.
          </p>
        </Section>

        <Section title="9. International Data Transfers">
          <p>
            Your data may be transferred to and processed in countries other than your own. We ensure
            such transfers comply with applicable data protection laws and that appropriate safeguards
            are in place to protect your information.
          </p>
        </Section>

        <Section title="10. Changes to This Policy">
          <p>
            We may update this Privacy Policy periodically. We will notify you of material changes
            by posting the updated policy on this page with a revised effective date. For significant
            changes, we may also notify you by email. We encourage you to review this policy regularly.
          </p>
        </Section>

        <Section title="11. Contact Us">
          <p>
            If you have questions about this Privacy Policy or how we handle your data, please contact
            our Privacy team:
          </p>
          <div className="bg-zinc-900/60 border border-[#FFB4B4]/20 rounded-xl p-6 mt-4">
            <p className="font-semibold text-white mb-3">Trendlio — Privacy Team</p>
            <p>Privacy inquiries: <a href="mailto:privacy@trendlio.app" className="text-[#FFB4B4] hover:underline">privacy@trendlio.app</a></p>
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
            <Link to="/privacy" className="text-[#FFB4B4]">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
