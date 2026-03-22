export default function AuditScorePanel() {
  const scores = [
    { category: 'SEO', score: 87, color: '#FFB4B4' },
    { category: 'Performance', score: 92, color: '#FFB4B4' },
    { category: 'Accessibility', score: 74, color: '#FFB4B4' },
    { category: 'Security', score: 89, color: '#FFB4B4' },
  ];

  return (
    <div className="bg-zinc-900/50 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
      <div className="text-xs text-gray-500 uppercase tracking-wider mb-6">Audit Score</div>
      
      <div className="space-y-4">
        {scores.map((item) => (
          <div key={item.category}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300">{item.category}</span>
              <span className="text-sm font-medium text-white">{item.score}</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${item.score}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="bg-[#FFB4B4] text-black px-4 py-3 rounded text-center font-medium">
          Overall: 84 / 100
        </div>
      </div>
    </div>
  );
}
