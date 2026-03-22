import { Link } from 'react-router';
import { Download, Link2, Zap, Users, TrendingUp, Sparkles, BarChart3, Brain, Instagram, Twitter } from 'lucide-react';
import CommentFlowHeader from '../components/CommentFlowHeader';
import AnimatedPreview from '../components/AnimatedPreview';
import SocialProof from '../components/SocialProof';
import BeforeAfter from '../components/BeforeAfter';
import PricingCard from '../components/PricingCard';
import ComingSoonCard from '../components/ComingSoonCard';
import FAQItem from '../components/FAQItem';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Grid Pattern Background */}
      <div
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial glow around hero */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-[#FFB4B4]/5 rounded-full blur-3xl pointer-events-none" />

      <CommentFlowHeader />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column */}
            <div>
              <div className="mb-6">
                <span className="inline-block text-xs text-[#FFB4B4] uppercase tracking-widest border border-[#FFB4B4]/30 bg-[#FFB4B4]/5 px-4 py-2 rounded-full font-medium">
                  Instant TikTok Comment Export
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1]">
                Turn TikTok comments into{' '}
                <span className="bg-gradient-to-r from-[#FFB4B4] to-pink-400 bg-clip-text text-transparent">
                  clean, actionable data
                </span>
              </h1>

              <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                Paste a TikTok video link and export usernames, comments, likes, and timestamps in seconds.
                <span className="text-white font-medium"> No setup. No clutter.</span> Just the spreadsheet-ready data you need.
              </p>

              {/* URL Input */}
              <div className="mb-6">
                <div className="flex items-center gap-3 bg-zinc-900/80 border border-white/20 rounded-xl p-4 mb-4 focus-within:border-[#FFB4B4] focus-within:shadow-lg focus-within:shadow-[#FFB4B4]/10 transition-all group">
                  <svg className="w-5 h-5 text-gray-500 group-focus-within:text-[#FFB4B4] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-8v16a3 3 0 11-2.83-3.18v-4.67a7.5 7.5 0 105.18 11.85h.01a7.35 7.35 0 003.57-2.07A7.5 7.5 0 0019.59 6.69z"/>
                  </svg>
                  <input
                    type="text"
                    placeholder="Paste TikTok video URL..."
                    className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500 text-lg"
                  />
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-[#FFB4B4] to-pink-400 text-black px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-[#FFB4B4]/30 transition-all text-lg font-bold flex items-center justify-center gap-2 group">
                    Start Free Export
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>

                  <button className="px-6 py-4 rounded-xl border border-white/20 text-white hover:bg-white/5 transition-all text-lg font-medium">
                    View Demo
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-2 bg-zinc-900/50 border border-white/10 text-gray-300 text-xs px-4 py-2 rounded-full">
                  <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  No credit card required
                </span>
                <span className="inline-flex items-center gap-2 bg-zinc-900/50 border border-white/10 text-gray-300 text-xs px-4 py-2 rounded-full">
                  <Zap className="w-3 h-3 text-[#FFB4B4]" />
                  1 free export daily
                </span>
                <span className="inline-flex items-center gap-2 bg-zinc-900/50 border border-white/10 text-gray-300 text-xs px-4 py-2 rounded-full">
                  <Download className="w-3 h-3 text-[#FFB4B4]" />
                  CSV + Excel ready
                </span>
              </div>

              <p className="text-sm text-gray-500">
                Public TikTok links only. No browser extensions or installation needed.
              </p>
            </div>

            {/* Right Column - Animated Preview */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFB4B4]/20 via-transparent to-transparent blur-3xl" />
              <div className="relative">
                <AnimatedPreview />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <SocialProof />

      {/* ── NEW: Everything you need / Features Section ─────────────── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-xs text-[#FFB4B4] uppercase tracking-widest border border-[#FFB4B4]/30 bg-[#FFB4B4]/5 px-4 py-2 rounded-full font-medium mb-5">
              Everything you need
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Built for TikTok growth</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Three powerful pillars that turn raw TikTok data into a clear path to viral content.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Analytics */}
            <div className="group bg-zinc-900/50 border border-white/10 rounded-2xl p-8 hover:border-[#FFB4B4]/30 hover:shadow-xl hover:shadow-[#FFB4B4]/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#FFB4B4]/10 border border-[#FFB4B4]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="w-6 h-6 text-[#FFB4B4]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Advanced Analytics</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                Deep-dive into your account performance — follower growth, video reach, engagement rate, and best post times. Understand exactly what drives your numbers.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Follower tracking', 'Engagement rate', 'Reach insights', 'Post timing'].map((tag) => (
                  <span key={tag} className="text-xs bg-[#FFB4B4]/5 border border-[#FFB4B4]/20 text-[#FFB4B4] px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Optimization */}
            <div className="group bg-zinc-900/50 border border-white/10 rounded-2xl p-8 hover:border-[#FFB4B4]/30 hover:shadow-xl hover:shadow-[#FFB4B4]/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#FFB4B4]/10 border border-[#FFB4B4]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-6 h-6 text-[#FFB4B4]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Content Optimization</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                AI-powered content recommendations based on your past performance. Know which hooks, formats, and topics resonate most with your specific audience.
              </p>
              <div className="flex flex-wrap gap-2">
                {['AI recommendations', 'Hook analysis', 'Trend detection', 'Best formats'].map((tag) => (
                  <span key={tag} className="text-xs bg-[#FFB4B4]/5 border border-[#FFB4B4]/20 text-[#FFB4B4] px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Comment Export */}
            <div className="group bg-zinc-900/50 border border-white/10 rounded-2xl p-8 hover:border-[#FFB4B4]/30 hover:shadow-xl hover:shadow-[#FFB4B4]/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#FFB4B4]/10 border border-[#FFB4B4]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Download className="w-6 h-6 text-[#FFB4B4]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Comment Analysis & Export</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                Analyze thousands of comments at once. Filter by sentiment, identify top fans, spot product requests, and export everything to Excel in one click.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Sentiment analysis', 'Excel export', 'Top commenters', 'Keyword filter'].map((tag) => (
                  <span key={tag} className="text-xs bg-[#FFB4B4]/5 border border-[#FFB4B4]/20 text-[#FFB4B4] px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEW: Account Overview Dashboard Section ──────────────────── */}
      <section className="py-24 px-6 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Your growth, at a glance</h2>
            <p className="text-xl text-gray-400">Everything you need to make smarter content decisions — in one clean dashboard.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative bg-zinc-900/80 border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-sm overflow-hidden">
              {/* Pink glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FFB4B4]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Header row */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Account Overview</p>
                  <h3 className="text-2xl font-bold">@yourcreatorhandle</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs bg-green-400/10 text-green-400 border border-green-400/20 px-3 py-1.5 rounded-full font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Growing fast
                </span>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Followers', value: '248K', delta: '+12.4%' },
                  { label: 'Avg Views', value: '1.2M', delta: '+8.1%' },
                  { label: 'Eng. Rate', value: '6.8%', delta: '+1.2%' },
                  { label: 'Best Time', value: '7 PM', delta: 'Mon – Thu' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-black/40 border border-white/5 rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold mb-0.5">{stat.value}</p>
                    <p className="text-xs text-[#FFB4B4]">{stat.delta}</p>
                  </div>
                ))}
              </div>

              {/* Bar chart */}
              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-3">Views — last 14 days</p>
                <div className="flex items-end gap-1.5 h-24">
                  {[38, 62, 47, 78, 55, 88, 70, 100, 67, 82, 91, 74, 85, 58].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-[#FFB4B4]/50 to-pink-400/20 hover:from-[#FFB4B4]/70 hover:to-pink-400/40 transition-all duration-200"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
                <div className="flex gap-6 text-sm">
                  <span className="text-gray-500">Top video this week: <span className="text-white font-medium">+1.4M views</span></span>
                  <span className="text-gray-500">Comments exported: <span className="text-[#FFB4B4] font-medium">3,412</span></span>
                </div>
                <button className="flex items-center gap-2 text-xs bg-[#FFB4B4]/10 text-[#FFB4B4] border border-[#FFB4B4]/20 px-4 py-2 rounded-lg hover:bg-[#FFB4B4]/20 transition-colors font-medium">
                  <Download className="w-3 h-3" />
                  Export comments
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How it works</h2>
            <p className="text-xl text-gray-400">One link in. One clean file out.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-8 text-center hover:border-[#FFB4B4]/30 transition-all group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFB4B4]/20 to-pink-500/20 border border-[#FFB4B4]/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Link2 className="w-8 h-8 text-[#FFB4B4]" />
              </div>
              <div className="inline-block bg-[#FFB4B4]/10 text-[#FFB4B4] text-xs px-3 py-1 rounded-full mb-4 font-mono">
                Step 1
              </div>
              <h3 className="text-2xl font-bold mb-3">Paste your TikTok URL</h3>
              <p className="text-gray-400">Drop in any public TikTok video link. No account connection needed.</p>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-8 text-center hover:border-[#FFB4B4]/30 transition-all group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFB4B4]/20 to-pink-500/20 border border-[#FFB4B4]/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-[#FFB4B4]" />
              </div>
              <div className="inline-block bg-[#FFB4B4]/10 text-[#FFB4B4] text-xs px-3 py-1 rounded-full mb-4 font-mono">
                Step 2
              </div>
              <h3 className="text-2xl font-bold mb-3">We extract the comments</h3>
              <p className="text-gray-400">Our system fetches and structures all visible comments into clean columns.</p>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-8 text-center hover:border-[#FFB4B4]/30 transition-all group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFB4B4]/20 to-pink-500/20 border border-[#FFB4B4]/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Download className="w-8 h-8 text-[#FFB4B4]" />
              </div>
              <div className="inline-block bg-[#FFB4B4]/10 text-[#FFB4B4] text-xs px-3 py-1 rounded-full mb-4 font-mono">
                Step 3
              </div>
              <h3 className="text-2xl font-bold mb-3">Download your clean CSV</h3>
              <p className="text-gray-400">Export instantly and open in Excel, Google Sheets, or any reporting tool.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <BeforeAfter />

      {/* Sample Export Preview */}
      <section className="py-24 px-6 bg-zinc-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">See exactly what you'll get</h2>
            <p className="text-xl text-gray-400">Clean, structured data ready for analysis</p>
          </div>

          <div className="bg-zinc-900/50 border border-white/10 rounded-xl overflow-hidden">
            {/* Preview Header */}
            <div className="bg-zinc-900/80 border-b border-white/10 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold mb-1">Sample Export</h3>
                  <p className="text-sm text-gray-400">1,284 comments • Export ready</p>
                </div>
                <div className="flex gap-3">
                  <button className="bg-[#FFB4B4] text-black px-6 py-2 rounded-lg hover:bg-[#FFD4D4] transition-colors font-medium flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download CSV
                  </button>
                  <button className="border border-white/20 text-white px-6 py-2 rounded-lg hover:bg-white/5 transition-colors font-medium">
                    Download XLSX
                  </button>
                </div>
              </div>
            </div>

            {/* Preview Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-zinc-800/50">
                    <th className="text-left py-3 px-6 text-xs font-medium text-gray-400 uppercase tracking-wide">Username</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-gray-400 uppercase tracking-wide">Comment</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-gray-400 uppercase tracking-wide">Likes</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-gray-400 uppercase tracking-wide">Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { username: '@sarahcreates', comment: 'This is exactly what I needed!', likes: 234, date: '2024-03-15 14:32' },
                    { username: '@marketingjohn', comment: 'Game changer for my workflow', likes: 189, date: '2024-03-15 13:18' },
                    { username: '@ecom_seller', comment: 'Finally! Been looking for this tool', likes: 156, date: '2024-03-14 22:45' },
                    { username: '@agency_alex', comment: 'Using this for client reports now', likes: 142, date: '2024-03-14 19:20' },
                    { username: '@content_creator_maya', comment: 'Love how clean the export is', likes: 128, date: '2024-03-14 16:55' },
                    { username: '@brand_manager', comment: 'Perfect for our analysis needs', likes: 103, date: '2024-03-14 11:30' },
                  ].map((row, index) => (
                    <tr key={index} className="border-t border-white/5 hover:bg-zinc-800/30 transition-colors">
                      <td className="py-4 px-6 text-gray-300 font-mono text-sm">{row.username}</td>
                      <td className="py-4 px-6 text-gray-400 text-sm">{row.comment}</td>
                      <td className="py-4 px-6 text-gray-300 text-sm">{row.likes}</td>
                      <td className="py-4 px-6 text-gray-500 text-sm font-mono">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Who it's for</h2>
            <p className="text-xl text-gray-400">Built for creators, marketers, ecommerce sellers, and agencies</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/10 rounded-xl p-8 hover:border-[#FFB4B4]/30 hover:shadow-xl hover:shadow-[#FFB4B4]/5 transition-all group">
              <Users className="w-12 h-12 text-[#FFB4B4] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">Creators</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Review audience feedback and save comments for content research and planning.
              </p>
            </div>

            <div className="bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/10 rounded-xl p-8 hover:border-[#FFB4B4]/30 hover:shadow-xl hover:shadow-[#FFB4B4]/5 transition-all group">
              <TrendingUp className="w-12 h-12 text-[#FFB4B4] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">Marketers</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Export campaign reactions and understand audience response patterns faster.
              </p>
            </div>

            <div className="bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/10 rounded-xl p-8 hover:border-[#FFB4B4]/30 hover:shadow-xl hover:shadow-[#FFB4B4]/5 transition-all group">
              <Download className="w-12 h-12 text-[#FFB4B4] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">E-commerce Sellers</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Track product interest, objections, and customer language from TikTok comments.
              </p>
            </div>

            <div className="bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/10 rounded-xl p-8 hover:border-[#FFB4B4]/30 hover:shadow-xl hover:shadow-[#FFB4B4]/5 transition-all group">
              <BarChart3 className="w-12 h-12 text-[#FFB4B4] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">Agencies</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Collect comment data for client reporting, research, and competitor analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-24 px-6 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Coming soon</h2>
            <p className="text-xl text-gray-400">Instagram export, AI analysis, sentiment, keyword clustering</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ComingSoonCard
              icon={<Brain className="w-10 h-10" />}
              title="AI Comment Analysis"
              description="Automatic insights and pattern detection from comment data."
            />
            <ComingSoonCard
              icon={<Sparkles className="w-10 h-10" />}
              title="Sentiment Detection"
              description="Understand positive, negative, and neutral comment sentiment."
            />
            <ComingSoonCard
              icon={<Instagram className="w-10 h-10" />}
              title="Instagram Export"
              description="Export Instagram comments with the same simple workflow."
            />
            <ComingSoonCard
              icon={<Twitter className="w-10 h-10" />}
              title="X / Twitter Support"
              description="Expand to Twitter/X comment and reply exports."
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple pricing</h2>
            <p className="text-xl text-gray-400">Start free. Upgrade when you need more exports.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              name="Free"
              price="$0"
              description="Perfect for trying out"
              features={[
                '1 export per day',
                'Basic CSV export',
                'Standard processing speed',
                'Public TikTok links only',
                'Community support',
              ]}
              cta="Start Free"
            />

            <PricingCard
              name="Pro"
              price="$9"
              period="month"
              description="For regular users"
              features={[
                'Unlimited exports',
                'Faster processing',
                'Priority queue',
                'CSV + XLSX formats',
                'Export history',
                'Email support',
                'No daily limits',
              ]}
              cta="Upgrade to Pro"
              popular={true}
            />

            <PricingCard
              name="Agency"
              price="$29"
              period="month"
              description="For teams and agencies"
              features={[
                'Everything in Pro',
                'Higher usage limits',
                'Team collaboration',
                'Priority support',
                'Early access to features',
                'API access (coming soon)',
                'Custom integrations',
              ]}
              cta="Start Agency Plan"
            />
          </div>

          <p className="text-center text-sm text-gray-500 mt-12">
            All plans include instant CSV exports. Upgrade or downgrade anytime.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 bg-zinc-900/20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Questions & answers</h2>
          </div>

          <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-8">
            <FAQItem
              question="What does Trendlio export?"
              answer="Trendlio exports TikTok comment data into a clean CSV format, including username, comment text, likes, and timestamp. You can open it directly in Excel, Google Sheets, or any spreadsheet software."
            />
            <FAQItem
              question="Do I need to install anything?"
              answer="No. Trendlio is completely web-based. Just paste a TikTok link and download the export. No browser extensions, no software installation, no complicated setup."
            />
            <FAQItem
              question="Can I use the CSV in Excel or Google Sheets?"
              answer="Yes. The export is structured to work cleanly in all major spreadsheet tools. You can sort, filter, and analyze the data immediately."
            />
            <FAQItem
              question="Is this for TikTok only?"
              answer="Yes, for Phase 1 the product focuses only on TikTok comment export. Instagram and other platforms are coming soon."
            />
            <FAQItem
              question="Will Instagram export be added?"
              answer="Yes. Instagram support is planned as a future feature after the TikTok MVP is proven."
            />
            <FAQItem
              question="Is AI analysis included?"
              answer="Not yet. Phase 1 is focused on fast, clean export. AI analysis, sentiment detection, and keyword clustering are coming soon as premium features."
            />
            <FAQItem
              question="Is there a free plan?"
              answer="Yes. You can export 1 TikTok video's comments per day for free. No credit card required."
            />
            <FAQItem
              question="Who is this built for?"
              answer="Creators, marketers, e-commerce sellers, and agencies that need clean comment data for research, reporting, analysis, and insights."
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFB4B4]/10 via-transparent to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Export your first dataset in{' '}
            <span className="bg-gradient-to-r from-[#FFB4B4] to-pink-400 bg-clip-text text-transparent">
              under a minute
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-12">
            One link. One clean file. No unnecessary complexity.
          </p>

          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex items-center gap-3 bg-zinc-900/80 border border-white/20 rounded-xl p-4 mb-4 focus-within:border-[#FFB4B4] focus-within:shadow-xl focus-within:shadow-[#FFB4B4]/20 transition-all">
              <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-8v16a3 3 0 11-2.83-3.18v-4.67a7.5 7.5 0 105.18 11.85h.01a7.35 7.35 0 003.57-2.07A7.5 7.5 0 0019.59 6.69z"/>
              </svg>
              <input
                type="text"
                placeholder="Paste TikTok video URL..."
                className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500 text-lg"
              />
            </div>
            <button className="w-full bg-gradient-to-r from-[#FFB4B4] to-pink-400 text-black px-8 py-5 rounded-xl hover:shadow-2xl hover:shadow-[#FFB4B4]/30 transition-all text-xl font-bold flex items-center justify-center gap-3 group">
              Create Free Account
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          <p className="text-sm text-gray-500">
            No credit card required • 1 free export daily • Instant access
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#FFB4B4] flex items-center justify-center">
                  <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                </div>
                <span className="text-xl font-bold">Trendlio</span>
              </div>
              <p className="text-sm text-gray-400 max-w-md">
                Turn TikTok comments into clean, actionable data. Built for creators, marketers, e-commerce sellers, and agencies.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#features" className="block hover:text-white transition-colors">Features</a>
                <a href="#how-it-works" className="block hover:text-white transition-colors">How It Works</a>
                <a href="#pricing" className="block hover:text-white transition-colors">Pricing</a>
                <a href="#faq" className="block hover:text-white transition-colors">FAQ</a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <Link to="/privacy" className="block hover:text-white transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="block hover:text-white transition-colors">Terms of Service</Link>
                <a href="mailto:hello@trendlio.app" className="block hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              © 2024 Trendlio. All rights reserved.
            </div>
            <div className="text-sm text-gray-500">
              Made for the TikTok creator economy
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
