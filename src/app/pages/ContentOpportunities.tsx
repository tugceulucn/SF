import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import {
  Lightbulb, AlertTriangle, Star, TrendingUp, ArrowRight
} from 'lucide-react';

interface OpportunityCard {
  icon: typeof Lightbulb;
  iconColor: string;
  iconBg: string;
  title: string;
  desc: string;
  commentCount: string;
  priority: string;
  priorityColor: string;
  accentColor: string;
}

const questionCards: OpportunityCard[] = [
  {
    icon: Lightbulb,
    iconColor: '#FBCFE8',
    iconBg: 'rgba(244,114,182,0.2)',
    title: 'Create a Shipping FAQ Video',
    desc: 'Hundreds of commenters ask about shipping costs, delivery times, and international shipping. A dedicated FAQ reel could convert many of these directly into buyers.',
    commentCount: '287 comments asking this',
    priority: 'High',
    priorityColor: '#F43F5E',
    accentColor: '#F472B6',
  },
  {
    icon: Lightbulb,
    iconColor: '#FBCFE8',
    iconBg: 'rgba(244,114,182,0.2)',
    title: 'Publish a Sizing Guide',
    desc: 'Many customers express confusion about sizing. A comprehensive fit guide video showing measurements and real body comparisons would reduce hesitation.',
    commentCount: '143 questions about sizing',
    priority: 'High',
    priorityColor: '#F43F5E',
    accentColor: '#F472B6',
  },
  {
    icon: Lightbulb,
    iconColor: '#FBCFE8',
    iconBg: 'rgba(244,114,182,0.2)',
    title: 'Answer "Is it worth the price?" Directly',
    desc: 'Price sensitivity is common in comments. Create a value breakdown video showing materials, craftsmanship, and what differentiates the product.',
    commentCount: '98 pricing questions',
    priority: 'Medium',
    priorityColor: '#F59E0B',
    accentColor: '#F472B6',
  },
];

const painPointCards: OpportunityCard[] = [
  {
    icon: AlertTriangle,
    iconColor: '#FB7185',
    iconBg: 'rgba(244,63,94,0.2)',
    title: 'Address Slow Shipping Complaints',
    desc: 'Shipping delay complaints are increasing. Proactively communicate shipping timelines, offer tracking updates, and consider posting an update video.',
    commentCount: '45 shipping complaints',
    priority: 'Urgent',
    priorityColor: '#F43F5E',
    accentColor: '#F43F5E',
  },
  {
    icon: AlertTriangle,
    iconColor: '#FB7185',
    iconBg: 'rgba(244,63,94,0.2)',
    title: 'Fix Sizing Inconsistency Perception',
    desc: 'Multiple comments mention size runs small or inconsistently. A transparency video about your sizing process could build trust and reduce returns.',
    commentCount: '38 sizing complaints',
    priority: 'High',
    priorityColor: '#F43F5E',
    accentColor: '#F43F5E',
  },
];

const praiseCards: OpportunityCard[] = [
  {
    icon: Star,
    iconColor: '#34D399',
    iconBg: 'rgba(52,211,153,0.2)',
    title: 'Amplify Purchase Celebration Comments',
    desc: 'Several high-visibility comments celebrate buying your product. Reposting these as UGC can serve as powerful social proof and drive more conversions.',
    commentCount: '72 organic praise comments',
    priority: 'Medium',
    priorityColor: '#10B981',
    accentColor: '#10B981',
  },
  {
    icon: Star,
    iconColor: '#34D399',
    iconBg: 'rgba(52,211,153,0.2)',
    title: 'Feature Community Testimonials',
    desc: 'Turn your most enthusiastic customers into brand advocates by featuring their comments in a dedicated "What People Are Saying" video series.',
    commentCount: '55 enthusiastic testimonials',
    priority: 'Low',
    priorityColor: '#10B981',
    accentColor: '#10B981',
  },
];

const trendCards: OpportunityCard[] = [
  {
    icon: TrendingUp,
    iconColor: '#FCD34D',
    iconBg: 'rgba(251,191,36,0.2)',
    title: 'Ride the #SizingGuide Trend',
    desc: 'Sizing guide content is trending +142% this week in your niche. Posting a comprehensive guide now could capture significant algorithm momentum.',
    commentCount: 'Trending +142% this week',
    priority: 'High',
    priorityColor: '#FBBF24',
    accentColor: '#FBBF24',
  },
  {
    icon: TrendingUp,
    iconColor: '#FCD34D',
    iconBg: 'rgba(251,191,36,0.2)',
    title: 'Capitalize on "Unboxing" Demand',
    desc: 'Unboxing and first-impression content is being requested in comments. This content type drives strong engagement and purchase intent in your category.',
    commentCount: '43 unboxing requests',
    priority: 'Medium',
    priorityColor: '#FBBF24',
    accentColor: '#FBBF24',
  },
];

const tabs = ['All', 'By Type', 'By Priority'];

function OpportunityCardComponent({ card }: { card: OpportunityCard }) {
  const Icon = card.icon;
  return (
    <div
      className="p-5 rounded-xl border transition-all"
      style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${card.accentColor}40`; (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${card.accentColor}10`; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2E2E2C'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: card.iconBg }}>
            <Icon className="w-4 h-4" style={{ color: card.iconColor }} />
          </div>
          <span className="text-white text-sm font-semibold leading-tight">{card.title}</span>
        </div>
        <span
          className="text-[10px] px-2 py-1 rounded-full font-semibold flex-shrink-0"
          style={{ background: `${card.priorityColor}20`, color: card.priorityColor, border: `1px solid ${card.priorityColor}40` }}
        >
          {card.priority}
        </span>
      </div>
      <p className="text-slate-400 text-xs leading-relaxed mb-4">{card.desc}</p>
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-slate-600">{card.commentCount}</span>
        <button
          className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-lg font-semibold transition-all"
          style={{ background: `${card.accentColor}20`, color: card.iconColor, border: `1px solid ${card.accentColor}30` }}
        >
          Use This
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

function Section({ title, icon, iconColor, cards }: { title: string; icon: typeof Lightbulb; iconColor: string; cards: OpportunityCard[] }) {
  const Icon = icon;
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-4 h-4" style={{ color: iconColor }} />
        <h2 className="text-white font-semibold text-sm">{title}</h2>
        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium ml-1" style={{ background: `${iconColor}20`, color: iconColor }}>
          {cards.length}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card, i) => (
          <OpportunityCardComponent key={i} card={card} />
        ))}
      </div>
    </div>
  );
}

export default function ContentOpportunities() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <DashboardLayout title="Content Opportunities">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Content Opportunities</h1>
          <p className="text-slate-500 text-sm">AI-curated ideas based on your audience's comments</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 px-4 py-2 rounded-lg border" style={{ background: '#1A1A18', borderColor: '#2E2E2C' }}>
          <Lightbulb className="w-3.5 h-3.5 text-yellow-400" />
          9 new opportunities this week
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-7 p-1 rounded-lg w-fit" style={{ background: '#1A1A18', border: '1px solid #2E2E2C' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-4 py-1.5 rounded-md text-xs font-medium transition-all"
            style={activeTab === tab ? {
              background: 'rgba(244,114,182,0.2)',
              color: '#FBCFE8',
              border: '1px solid rgba(244,114,182,0.3)',
            } : {
              background: 'transparent',
              color: '#64748B',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <Section
        title="Questions to Answer"
        icon={Lightbulb}
        iconColor="#FBCFE8"
        cards={questionCards}
      />
      <Section
        title="Pain Points to Address"
        icon={AlertTriangle}
        iconColor="#FB7185"
        cards={painPointCards}
      />
      <Section
        title="Praise to Amplify"
        icon={Star}
        iconColor="#34D399"
        cards={praiseCards}
      />
      <Section
        title="Trend Opportunities"
        icon={TrendingUp}
        iconColor="#FCD34D"
        cards={trendCards}
      />
    </DashboardLayout>
  );
}