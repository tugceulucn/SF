import { Link } from "react-router";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">Trendlio</span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Advanced TikTok analytics, content insights, and comment analysis — built for creators who want to grow smarter.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <a href="#features" className="block hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="block hover:text-white transition-colors">How It Works</a>
              <a href="#pricing" className="block hover:text-white transition-colors">Pricing</a>
            </div>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <Link to="/terms" className="block hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/privacy" className="block hover:text-white transition-colors">Privacy Policy</Link>
              <a href="mailto:hello@signalflow.app" className="block hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <span>© {new Date().getFullYear()} Trendlio. All rights reserved.</span>
          <span>Built for TikTok creators who move fast.</span>
        </div>
      </div>
    </footer>
  );
}
