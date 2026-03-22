export default function SocialProof() {
  return (
    <div className="border-y border-white/10 bg-zinc-900/30 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="group">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 tabular-nums">
              12,000<span className="text-[#FFB4B4]">+</span>
            </div>
            <div className="text-sm text-gray-400">Exports Created</div>
          </div>
          
          <div className="group">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 tabular-nums">
              &lt;10<span className="text-[#FFB4B4]">s</span>
            </div>
            <div className="text-sm text-gray-400">Average Processing Time</div>
          </div>
          
          <div className="group">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 tabular-nums">
              2.8M<span className="text-[#FFB4B4]">+</span>
            </div>
            <div className="text-sm text-gray-400">Comments Processed</div>
          </div>
          
          <div className="group">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 tabular-nums">
              100<span className="text-[#FFB4B4]">%</span>
            </div>
            <div className="text-sm text-gray-400">Spreadsheet Compatible</div>
          </div>
        </div>
      </div>
    </div>
  );
}
