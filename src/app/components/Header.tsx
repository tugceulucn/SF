export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-mono">
              <span className="text-white">fixmy</span>
              <span className="text-[#FFB4B4]">land</span>
              <span className="text-white">.ing</span>
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
              How it Works
            </a>
            <a href="#pricing" className="text-sm text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
              Pricing
            </a>
            <a href="#reviews" className="text-sm text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
              Reviews
            </a>
            <a href="#faq" className="text-sm text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
              FAQ
            </a>
            <a href="#stats" className="text-sm text-gray-300 hover:text-white transition-colors uppercase tracking-wide">
              Stats
            </a>
          </nav>

          {/* CTA Button */}
          <button className="bg-[#FFB4B4] text-black px-6 py-2 rounded hover:bg-[#FFD4D4] transition-colors uppercase tracking-wide text-sm font-medium">
            Log In
          </button>
        </div>
      </div>
    </header>
  );
}
