interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export default function PricingCard({ 
  name, 
  price, 
  period = 'month',
  description, 
  features, 
  cta,
  popular = false 
}: PricingCardProps) {
  return (
    <div className={`relative bg-zinc-900/50 border rounded-2xl p-8 transition-all ${
      popular 
        ? 'border-[#FFB4B4] scale-105 shadow-2xl shadow-[#FFB4B4]/20' 
        : 'border-white/10 hover:border-white/20'
    }`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-[#FFB4B4] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-2xl font-bold mb-2">{name}</h3>
        <p className="text-sm text-gray-400">{description}</p>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold">{price}</span>
          {price !== '$0' && <span className="text-gray-400">/ {period}</span>}
        </div>
      </div>

      <button className={`w-full py-3 px-6 rounded-lg font-medium transition-all mb-8 ${
        popular
          ? 'bg-[#FFB4B4] text-black hover:bg-[#FFD4D4] shadow-lg'
          : 'bg-zinc-800 text-white hover:bg-zinc-700'
      }`}>
        {cta}
      </button>

      <div className="space-y-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <svg
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                popular ? 'text-[#FFB4B4]' : 'text-gray-400'
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-sm text-gray-300">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
