export default function MarqueeStrip() {
  const items = [
    'SEO ANALYSIS',
    'ACCESSIBILITY AUDIT',
    'PERFORMANCE SCORES',
    'DESIGN REVIEW',
    'MOBILE RESPONSIVENESS',
    'AI INSIGHTS',
  ];

  return (
    <div className="bg-[#FFB4B4] py-3 overflow-hidden relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((item, index) => (
          <span
            key={index}
            className="inline-block text-black font-mono text-sm uppercase tracking-wider mx-8"
          >
            {item} |||
          </span>
        ))}
      </div>
    </div>
  );
}
