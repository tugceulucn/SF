export default function ScoreCard() {
  const metrics = [
    { label: 'SEO', score: 92, grade: 'A', changes: '8/1X' },
    { label: 'CONVERSION', score: 87, grade: 'B', changes: '5/2X' },
    { label: 'PERFORMANCE', score: 81, grade: 'B', changes: '4/3X' },
    { label: 'ACCESSIBILITY', score: 74, grade: 'C', changes: '6/4X' },
    { label: 'SECURITY', score: 89, grade: 'B', changes: '5/1X' },
    { label: 'DOMAIN', score: 85, grade: 'B', changes: '3/1X' },
  ];

  return (
    <div className="bg-zinc-900/50 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            <div className="w-1 h-4 bg-[#FFB4B4]"></div>
            <div className="w-1 h-4 bg-[#FFB4B4]"></div>
            <div className="w-1 h-4 bg-[#FFB4B4]"></div>
          </div>
          <span className="text-gray-400 text-sm font-mono">datafa.st</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span>12.4s scan</span>
          <span>2.4 MB</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Overall Score */}
        <div className="col-span-2 lg:col-span-1 flex flex-col items-center justify-center p-6 bg-zinc-900/50 border border-white/5 rounded">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-4">Overall Score</div>
          
          {/* Circular Progress */}
          <div className="relative w-32 h-32">
            <svg className="transform -rotate-90 w-32 h-32">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-zinc-800"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${(84 / 100) * 351.86} 351.86`}
                className="text-green-500"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-4xl font-bold text-white">84</div>
              <div className="text-xs text-gray-500">/100</div>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-gray-400">
            Grade: <span className="text-white font-medium">B</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="col-span-2 lg:col-span-1 grid grid-cols-2 gap-2">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-zinc-900/50 border border-white/5 rounded p-3"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs text-gray-500 uppercase tracking-wide">
                  {metric.label}
                </span>
                <span className={`text-xs font-medium ${
                  metric.grade === 'A' ? 'text-green-500' : 
                  metric.grade === 'B' ? 'text-[#FFB4B4]' : 
                  'text-yellow-500'
                }`}>
                  {metric.grade}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {metric.score}
              </div>
              <div className="text-xs text-gray-600">{metric.changes}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
