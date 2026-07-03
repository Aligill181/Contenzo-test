import React, { useState } from 'react';
import { Logo } from '../components/Logo';
import { 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Coins, 
  Sparkles, 
  CheckCircle, 
  Zap, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Search,
  Globe
} from 'lucide-react';
import { Listing } from '../types';

interface HomeViewProps {
  listings: Listing[];
  onViewChange: (view: string) => void;
  currencySymbol: string;
  currencyRate: number;
}

export const HomeView: React.FC<HomeViewProps> = ({ 
  listings, 
  onViewChange,
  currencySymbol,
  currencyRate
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [searchText, setSearchText] = useState('');

  const featured = listings.slice(0, 3);

  const stats = [
    { value: '4,850+', label: 'Vetted Publishers', icon: '🌐' },
    { value: '32 Hours', label: 'Average Turnaround', icon: '⚡' },
    { value: '84.2M+', label: 'Combined Monthly Traffic', icon: '📈' },
    { value: '0%', label: 'Middleman Markups', icon: '💎' }
  ];

  const benefits = [
    {
      title: 'Decentralized Peer-to-Peer Pricing',
      desc: 'Connect with website owners directly. Traditional agencies add up to 250% markups; on Contenzo, you pay the direct price set by publishers.',
      icon: <Coins className="h-6 w-6 text-emerald-500" />
    },
    {
      title: 'Algorithmic Escrow Guarantees',
      desc: 'Funds are placed in secure escrows. We only credit publishers once the guest post link is verified live, indexable, and do-follow.',
      icon: <ShieldCheck className="h-6 w-6 text-emerald-500" />
    },
    {
      title: 'Continuous Link Verification',
      desc: 'Our proprietary backlink crawler audits your active links 24/7. Receive instant notifications if a link is deleted or converted to no-follow.',
      icon: <TrendingUp className="h-6 w-6 text-emerald-500" />
    },
    {
      title: 'Native Copywriting Services',
      desc: 'Choose to provide your own articles, or let our trained editorial copywriting specialists compose search-optimized, high-retention stories.',
      icon: <Sparkles className="h-6 w-6 text-emerald-500" />
    }
  ];

  const faqs = [
    {
      q: "What is Contenzo and how does it compare to agencies?",
      a: "Contenzo is a SaaS marketplace that removes agencies and intermediaries entirely. Traditional SEO agencies book the same guest posts, apply 2-3x pricing markups, and act as a bottleneck. Contenzo connects you directly with vetted domain owners, cutting costs by up to 70% and accelerating turnaround times."
    },
    {
      q: "How does the Escrow wallet protection system work?",
      a: "When you book a placement, your funds are safely secured in your Contenzo wallet in escrow. The seller drafts the content and publishes the article. Once you review the live link and click 'Approve', the escrow funds are released to the publisher. If they fail to deliver within their turnaround time, your funds are refunded instantly."
    },
    {
      q: "Are the guest post links permanent and do-follow?",
      a: "Yes. All publishers listing on Contenzo agree to keep the links active permanently. By default, placements are guaranteed do-follow unless clearly specified otherwise. Our automated indexing monitors your backlinks daily to guarantee continuous rank equity."
    },
    {
      q: "Do you accept niche industries like Casino, Crypto, or CBD?",
      a: "Yes! Many of our listed publishers accept niche articles. You can use our advanced search filters to discover publishers that accept Casino, Crypto, CBD, Betting, or Adult content, and view their individual pricing structures immediately."
    }
  ];

  const testimonials = [
    {
      quote: "Contenzo slashed our monthly guest posting agency bill from £8,000 to under £2,400 while doubling our average DA score. Direct buying is an absolute game-changer.",
      author: "Marcus Vance",
      role: "SEO Director, FinTech ScaleUp",
      avatar: "MV"
    },
    {
      quote: "As a publisher with over 300K monthly organic visits, Contenzo allowed us to secure steady, vetted content orders without losing 50% to intermediary brokers.",
      author: "Elena Rostov",
      role: "Founder, TechRadar DE Outreach",
      avatar: "ER"
    }
  ];

  return (
    <div className="space-y-20 font-sans pb-16 overflow-hidden bg-[#050505] text-[#F0F0F0]">
      
      {/* Premium Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 border-b border-white/5 bg-[#050505]">
        
        {/* Animated Background Gradients & Circles */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-60">
          <div className="absolute top-0 left-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-1/2 right-10 w-80 h-80 rounded-full bg-purple-600/5 blur-[100px] animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          {/* Main Slogan Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-2 w-fit">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            <span className="text-[11px] font-bold tracking-widest uppercase text-gray-300">Buy Direct. No Middlemen.</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-[76px] font-extrabold text-gradient tracking-tighter leading-[1.05] max-w-5xl mx-auto font-sans">
            The New Era of<br />
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-serif text-indigo-400 font-normal">Digital PR Placements</span>
          </h1>

          {/* Tagline */}
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Access vetted publishers with verified traffic metrics. Transparent peer-to-peer pricing, escrow placement guarantees, and zero middleman markups.
          </p>

          {/* Interactive Search Bar on Homepage */}
          <div className="max-w-xl mx-auto p-2 glass rounded-2xl search-shadow flex gap-2">
            <div className="flex-grow flex items-center gap-2 pl-3">
              <Search className="h-5 w-5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search domains, categories, or country filters..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onViewChange('marketplace');
                }}
                className="w-full bg-transparent focus:outline-none text-xs sm:text-sm font-semibold text-white placeholder-gray-500"
              />
            </div>
            <button
              onClick={() => onViewChange('marketplace')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5"
            >
              Search Database <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Featured Publisher Domain Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-xs text-gray-500 font-bold font-mono">
            <span>POPULAR DOMAINS:</span>
            <span className="bg-white/5 border border-white/5 py-1 px-3.5 rounded-full hover:text-indigo-400 hover:border-indigo-400/30 transition cursor-pointer">techradar.co.uk</span>
            <span className="bg-white/5 border border-white/5 py-1 px-3.5 rounded-full hover:text-indigo-400 hover:border-indigo-400/30 transition cursor-pointer">financejournal.com</span>
            <span className="bg-white/5 border border-white/5 py-1 px-3.5 rounded-full hover:text-indigo-400 hover:border-indigo-400/30 transition cursor-pointer">healthliving.de</span>
          </div>

        </div>
      </section>

      {/* Live Marketplace Statistics Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 glass p-8 rounded-3xl shadow-2xl accent-glow">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <span className="text-3xl block mb-2">{stat.icon}</span>
              <span className="text-3xl font-extrabold text-white block font-sans tracking-tight">
                {stat.value}
              </span>
              <span className="stat-badge">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* featured Websites Preview Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Featured Publishers</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
              Direct Access to Top-Tier Backlink Placements
            </h2>
          </div>
          <button
            onClick={() => onViewChange('marketplace')}
            className="flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer"
          >
            Explore all {listings.length} domains <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map(listing => {
            const finalPrice = Math.round(listing.price * currencyRate);

            return (
              <div 
                key={listing.id}
                onClick={() => onViewChange('marketplace')}
                className="glass p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer space-y-4 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{listing.logo}</span>
                    <span className="text-xs font-bold text-gray-200 font-mono lowercase">{listing.domain}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] bg-indigo-500/10 text-indigo-300 font-bold py-0.5 px-2 rounded-full border border-indigo-500/20">
                    DA {listing.da} • DR {listing.dr}
                  </span>
                </div>

                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {listing.description}
                </p>

                <div className="flex justify-between items-center text-[11px] text-gray-500 pt-2 border-t border-white/5">
                  <span>Monthly Visits: <span className="font-bold text-gray-300 font-mono">{(listing.traffic / 1000).toFixed(0)}K+</span></span>
                  <span className="text-sm font-extrabold text-white font-mono">{currencySymbol}{finalPrice}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Marketplace Category Grid */}
      <section className="bg-zinc-950/40 border-y border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Campaign Verticals</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Vetted Publishers in Over 15 Niche Categories
            </h2>
            <p className="text-sm text-gray-400 max-w-xl mx-auto">
              Choose the exact market vertical matching your target landing pages to optimize relevance.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'Technology & SaaS', icon: '💻', count: 120 },
              { title: 'Fintech & Economy', icon: '📈', count: 85 },
              { title: 'Health & Nutrients', icon: '🌿', count: 64 },
              { title: 'Crypto & Blockchain', icon: '🪙', count: 48 },
              { title: 'Luxury & Travel', icon: '🗼', count: 92 },
              { title: 'Press Releases / PR', icon: '📰', count: 110 },
              { title: 'Casino & Betting', icon: '🎲', count: 35 },
              { title: 'Adult & Wellness', icon: '🔞', count: 18 }
            ].map((cat, idx) => (
              <div
                key={idx}
                onClick={() => onViewChange('marketplace')}
                className="glass p-5 rounded-2xl hover:scale-[1.02] hover:border-indigo-500/50 transition-all duration-300 cursor-pointer flex items-center gap-4"
              >
                <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center text-lg">{cat.icon}</div>
                <div>
                  <span className="text-xs font-bold text-gray-200 block">{cat.title}</span>
                  <span className="text-[10px] text-gray-500 block font-semibold">{cat.count} Active Sites</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Marketplace Benefits (Why Buy Direct) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Why Contenzo Marketplace?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Designed for agencies and direct brands who demand perfection.
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Contenzo cuts out agency sales reps, hidden pricing markups, and long email negotiations. Manage your backlink outreach program with 100% mechanical transparency.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onViewChange('marketplace')}
              className="px-6 py-3 bg-white hover:bg-gray-100 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
            >
              Start browsing listings
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="glass p-6 rounded-2xl space-y-3">
              <div className="p-2.5 bg-indigo-500/10 rounded-xl w-max text-indigo-400">{benefit.icon}</div>
              <h4 className="text-sm font-bold text-gray-200">{benefit.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Trust / Testimonies */}
      <section className="bg-zinc-950 border-y border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">Client Feedback</span>
            <h3 className="text-2xl md:text-3xl font-extrabold leading-tight text-white">
              Loved by marketing experts worldwide.
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Find out how direct-to-publisher matching is revolutionizing the guest blogging paradigm.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {testimonials.map((test, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl flex flex-col justify-between">
                <p className="text-xs text-gray-300 italic leading-relaxed">
                  "{test.quote}"
                </p>
                <div className="flex items-center gap-3 pt-4 mt-4 border-t border-white/5">
                  <div className="h-8 w-8 bg-indigo-600 text-white font-black flex items-center justify-center text-xs rounded-full">
                    {test.avatar}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">{test.author}</span>
                    <span className="text-[10px] text-gray-500 block">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion FAQs list */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Got Questions?</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="glass rounded-2xl divide-y divide-white/5 overflow-hidden">
          {faqs.map((faq, idx) => {
            const isOpened = activeFaq === idx;

            return (
              <div key={idx} className="transition">
                <button
                  onClick={() => setActiveFaq(isOpened ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-white/5 transition"
                >
                  <span className="text-xs sm:text-sm font-bold text-gray-200">
                    {faq.q}
                  </span>
                  {isOpened ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
                </button>
                
                {isOpened && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 rounded-3xl p-8 md:p-12 text-white text-center space-y-6 relative overflow-hidden shadow-2xl accent-glow border border-white/10">
          {/* Accent decoration */}
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight max-w-xl mx-auto leading-tight">
            Ready to scale your organic search visibility?
          </h2>
          <p className="text-sm text-indigo-100 max-w-lg mx-auto leading-relaxed">
            Create your free account today. Start filtering thousands of vetted publishers, compare authority scores, and acquire backlinks without any middleman markup.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-3 relative z-10">
            <button
              onClick={() => onViewChange('marketplace')}
              className="bg-white hover:bg-gray-100 text-black font-extrabold text-xs uppercase tracking-wider py-3 px-6 rounded-xl transition shadow-md active:scale-95 cursor-pointer"
            >
              Get started for free
            </button>
            <button
              onClick={() => onViewChange('kb')}
              className="bg-black/40 hover:bg-black/60 border border-white/10 text-white font-extrabold text-xs uppercase tracking-wider py-3 px-6 rounded-xl transition cursor-pointer"
            >
              See how it works
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
