import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features?: string[];
}

export default function FeatureCard({ icon, title, description, features }: FeatureCardProps) {
  return (
    <div className="bg-zinc-900/50 border border-white/10 rounded-lg p-8 hover:border-[#FFB4B4]/30 transition-all">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-2xl font-bold text-white uppercase">{title}</h3>
        <div className="text-gray-400">{icon}</div>
      </div>
      
      <p className="text-gray-400 mb-6 leading-relaxed">
        {description}
      </p>

      {features && features.length > 0 && (
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-[#FFB4B4] flex-shrink-0 mt-0.5"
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
              <span className="text-gray-300 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
