import { useState, useEffect } from 'react';

export default function AnimatedPreview() {
  const [step, setStep] = useState(0);
  const [commentCount, setCommentCount] = useState(0);

  const steps = [
    'Validating link...',
    'Fetching visible comments...',
    'Structuring data...',
    'Preparing file...',
    'Export ready!'
  ];

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1500);

    return () => clearInterval(stepInterval);
  }, []);

  useEffect(() => {
    if (step === 1) {
      const countInterval = setInterval(() => {
        setCommentCount(prev => {
          if (prev < 1284) {
            return prev + 47;
          }
          return 1284;
        });
      }, 100);

      return () => clearInterval(countInterval);
    }
  }, [step]);

  const sampleComments = [
    { username: '@sarahcreates', comment: 'This is exactly what I needed! 🔥', likes: 234, date: '2024-03-15' },
    { username: '@marketingjohn', comment: 'Game changer for my workflow', likes: 189, date: '2024-03-15' },
    { username: '@ecom_seller', comment: 'Finally! Been looking for this tool', likes: 156, date: '2024-03-14' },
  ];

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-6 backdrop-blur-sm relative overflow-hidden">
      {/* Animated Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFB4B4]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5 relative z-10">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full transition-all duration-500 ${
            step === steps.length - 1 
              ? 'bg-green-500 animate-pulse' 
              : 'bg-[#FFB4B4] animate-pulse'
          }`} />
          <span className="text-sm text-gray-400 font-mono">{steps[step]}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{step === steps.length - 1 ? '8.4s' : `${(step + 1) * 2}s`}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 relative z-10">
        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#FFB4B4] to-pink-400 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Video Info */}
      <div className="mb-4 relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-4 h-4 text-[#FFB4B4]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-8v16a3 3 0 11-2.83-3.18v-4.67a7.5 7.5 0 105.18 11.85h.01a7.35 7.35 0 003.57-2.07A7.5 7.5 0 0019.59 6.69z"/>
          </svg>
          <span className="text-xs text-gray-500 font-mono">tiktok.com/@user/video/...</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-3xl font-bold text-white tabular-nums">
            {commentCount.toLocaleString()}
          </div>
          <div className="text-sm text-gray-400">comments {step >= 3 ? 'exported' : 'found'}</div>
        </div>
      </div>

      {/* Format Badge */}
      <div className="flex gap-2 mb-4 relative z-10">
        <span className="inline-flex items-center gap-1 bg-[#FFB4B4]/10 text-[#FFB4B4] text-xs px-3 py-1 rounded-full border border-[#FFB4B4]/20">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          CSV Format
        </span>
        <span className="inline-flex items-center gap-1 bg-zinc-800 text-gray-300 text-xs px-3 py-1 rounded-full">
          Excel Ready
        </span>
      </div>

      {/* Table Preview */}
      <div className={`bg-black/30 rounded-lg overflow-hidden border border-white/5 transition-all duration-500 relative z-10 ${
        step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-zinc-800/50">
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-400 uppercase tracking-wide">Username</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-400 uppercase tracking-wide">Comment</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-400 uppercase tracking-wide">Likes</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-400 uppercase tracking-wide">Date</th>
              </tr>
            </thead>
            <tbody>
              {sampleComments.map((comment, index) => (
                <tr 
                  key={index} 
                  className="border-t border-white/5 hover:bg-zinc-800/30 transition-all"
                  style={{
                    animation: step >= 2 ? `slideUp 0.3s ease-out ${index * 0.1}s both` : 'none'
                  }}
                >
                  <td className="py-2 px-3 text-gray-300 font-mono text-xs">{comment.username}</td>
                  <td className="py-2 px-3 text-gray-400 text-xs">{comment.comment}</td>
                  <td className="py-2 px-3 text-gray-300 text-xs">{comment.likes}</td>
                  <td className="py-2 px-3 text-gray-500 text-xs font-mono">{comment.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Download Button */}
      <button 
        className={`w-full mt-4 px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all relative z-10 ${
          step === steps.length - 1
            ? 'bg-[#FFB4B4] text-black hover:bg-[#FFD4D4] shadow-lg shadow-[#FFB4B4]/20 hover:shadow-xl hover:shadow-[#FFB4B4]/30'
            : 'bg-zinc-800 text-gray-500 cursor-not-allowed'
        }`}
        disabled={step !== steps.length - 1}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        {step === steps.length - 1 ? 'Download Clean CSV' : 'Processing...'}
      </button>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
