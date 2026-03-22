interface ComingSoonCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function ComingSoonCard({ title, description, icon }: ComingSoonCardProps) {
  return (
    <div className="relative bg-zinc-900/30 border border-white/5 rounded-lg p-6 opacity-60">
      <div className="absolute top-4 right-4">
        <span className="bg-zinc-800 text-gray-400 text-xs px-3 py-1 rounded-full uppercase tracking-wide">
          Coming Soon
        </span>
      </div>
      
      <div className="mb-4 text-gray-500">
        {icon}
      </div>
      
      <h3 className="text-lg font-bold text-gray-400 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
