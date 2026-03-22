import { X, Check } from 'lucide-react';

export default function BeforeAfter() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Stop copy-pasting comments manually
          </h2>
          <p className="text-xl text-gray-400">
            Go from messy manual work to clean structured data in seconds
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Before */}
          <div className="bg-zinc-900/30 border border-red-500/20 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                <X className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold">Before</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-400">
                <X className="w-5 h-5 text-red-500/60 flex-shrink-0 mt-0.5" />
                <span>Manually copying comments one by one</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <X className="w-5 h-5 text-red-500/60 flex-shrink-0 mt-0.5" />
                <span>Losing track of usernames and timestamps</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <X className="w-5 h-5 text-red-500/60 flex-shrink-0 mt-0.5" />
                <span>Messy unstructured notes and documents</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <X className="w-5 h-5 text-red-500/60 flex-shrink-0 mt-0.5" />
                <span>Hours wasted on data collection</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <X className="w-5 h-5 text-red-500/60 flex-shrink-0 mt-0.5" />
                <span>Hard to analyze or share with team</span>
              </div>
            </div>
          </div>

          {/* After */}
          <div className="bg-zinc-900/30 border border-[#FFB4B4]/20 rounded-xl p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFB4B4]/5 via-transparent to-transparent" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#FFB4B4]/10 flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#FFB4B4]" />
                </div>
                <h3 className="text-2xl font-bold">After</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#FFB4B4] flex-shrink-0 mt-0.5" />
                  <span>Paste one link, export all comments instantly</span>
                </div>
                <div className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#FFB4B4] flex-shrink-0 mt-0.5" />
                  <span>Clean spreadsheet with username, likes, timestamps</span>
                </div>
                <div className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#FFB4B4] flex-shrink-0 mt-0.5" />
                  <span>Excel-ready format for instant analysis</span>
                </div>
                <div className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#FFB4B4] flex-shrink-0 mt-0.5" />
                  <span>Export complete in under 10 seconds</span>
                </div>
                <div className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#FFB4B4] flex-shrink-0 mt-0.5" />
                  <span>Easy to share and collaborate on reports</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
