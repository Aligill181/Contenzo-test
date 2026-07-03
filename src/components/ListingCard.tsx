import React, { useState } from 'react';
import { 
  Check, 
  X, 
  TrendingUp, 
  Globe, 
  Calendar, 
  ShoppingCart, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  ShieldCheck, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';
import { Listing } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface ListingCardProps {
  listing: Listing;
  currencySymbol: string;
  currencyRate: number;
  onAddToCart: (listing: Listing) => void;
  isInCart: boolean;
  onInstantBuy: (listing: Listing) => void;
  onToggleWishlist?: (listing: Listing) => void;
  isWishlisted?: boolean;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  currencySymbol,
  currencyRate,
  onAddToCart,
  isInCart,
  onInstantBuy,
  onToggleWishlist,
  isWishlisted = false
}) => {
  const [showChart, setShowChart] = useState(false);

  const priceInSelectedCurrency = Math.round(listing.price * currencyRate);

  // Sparkline calculation for neat dashboard summaries
  const firstTraffic = listing.trafficHistory[0]?.traffic || 0;
  const lastTraffic = listing.trafficHistory[listing.trafficHistory.length - 1]?.traffic || 0;
  const trafficDiff = lastTraffic - firstTraffic;
  const trafficGrowthPercent = ((trafficDiff / firstTraffic) * 100).toFixed(1);

  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl shadow-xs hover:shadow-md transition duration-300 overflow-hidden font-sans flex flex-col h-full">
      
      {/* Card Header (Niche Badges & Verification Status) */}
      <div className="p-4 border-b border-slate-50 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-xl">{listing.logo}</span>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xs font-extrabold text-slate-800 dark:text-white font-mono lowercase">
                {listing.domain}
              </span>
              {listing.verified && (
                <span className="inline-flex items-center gap-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  <ShieldCheck className="h-3 w-3" /> Verified Owner
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
              Turnaround: <span className="font-semibold text-slate-600 dark:text-slate-300"><Clock className="h-2.5 w-2.5 inline mr-0.5" />{listing.turnaroundTime}</span>
            </span>
          </div>
        </div>
        
        {/* Wishlist button */}
        {onToggleWishlist && (
          <button
            onClick={() => onToggleWishlist(listing)}
            className={`p-1.5 rounded-lg border transition ${
              isWishlisted
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <Star className="h-3.5 w-3.5 fill-current" />
          </button>
        )}
      </div>

      {/* Main Body */}
      <div className="p-5 flex-grow space-y-4">
        {/* Description & Categories */}
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
            {listing.description}
          </p>
          <div className="flex flex-wrap gap-1 mt-2.5">
            {listing.categories.slice(0, 3).map(cat => (
              <span key={cat} className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded">
                {cat}
              </span>
            ))}
            {listing.categories.length > 3 && (
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded">
                +{listing.categories.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Authority Metrics Scoreboard */}
        <div className="grid grid-cols-5 gap-1 text-center bg-slate-50 dark:bg-slate-900/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-900">
          <div>
            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Moz DA</span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-250 font-mono">{listing.da}</span>
          </div>
          <div>
            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Ahrefs DR</span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-250 font-mono">{listing.dr}</span>
          </div>
          <div>
            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Majestic TF</span>
            <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{listing.tf}</span>
          </div>
          <div>
            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Majestic CF</span>
            <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{listing.cf}</span>
          </div>
          <div>
            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Spam</span>
            <span className={`text-sm font-extrabold font-mono ${listing.spamScore > 5 ? 'text-amber-500' : 'text-slate-500 dark:text-slate-400'}`}>{listing.spamScore}%</span>
          </div>
        </div>

        {/* Demographic Country Language Row */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span className="flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-slate-400" />
            <span>{listing.country} ({listing.language})</span>
          </span>
          <span className="bg-slate-100 dark:bg-slate-900 text-[9px] font-extrabold text-slate-500 dark:text-slate-400 py-0.5 px-2 rounded-full uppercase tracking-wider">
            {listing.linkType} link
          </span>
        </div>

        {/* Allowed target niches toggles matrix */}
        <div className="border-t border-slate-100 dark:border-slate-900 pt-3">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 block mb-1.5">Niche Access Rights</span>
          <div className="grid grid-cols-5 gap-1 text-[10px] text-center font-bold">
            <div className={`p-1 rounded ${listing.acceptsCasino ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/5 text-rose-500/40 line-through'}`}>🎰 Cas</div>
            <div className={`p-1 rounded ${listing.acceptsCrypto ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/5 text-rose-500/40 line-through'}`}>🪙 Cry</div>
            <div className={`p-1 rounded ${listing.acceptsCbd ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/5 text-rose-500/40 line-through'}`}>🌿 Cbd</div>
            <div className={`p-1 rounded ${listing.acceptsBetting ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/5 text-rose-500/40 line-through'}`}>🎲 Bet</div>
            <div className={`p-1 rounded ${listing.acceptsAdult ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/5 text-rose-500/40 line-through'}`}>🔞 Adu</div>
          </div>
        </div>

        {/* Organic traffic Sparkline / Trigger to open organic chart */}
        <div className="border-t border-slate-100 dark:border-slate-900 pt-3">
          <button
            onClick={() => setShowChart(!showChart)}
            className="w-full flex items-center justify-between text-xs hover:text-emerald-500 transition text-slate-600 dark:text-slate-350"
          >
            <span className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              <span className="font-semibold text-slate-700 dark:text-slate-300 font-mono">{(listing.traffic).toLocaleString()}</span>
              <span className="text-[10px] text-slate-400">monthly organic visits</span>
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
              +{trafficGrowthPercent}%
              {showChart ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </span>
          </button>

          {/* Recharts Traffic Plot Panel */}
          {showChart && (
            <div className="h-32 mt-3 pt-1 border-t border-slate-50 dark:border-slate-850">
              <span className="text-[9px] font-bold uppercase text-slate-400 block mb-1">Organic Monthly Search Curve</span>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={listing.trafficHistory} margin={{ top: 2, right: 2, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '8px' }}
                    labelStyle={{ color: '#94A3B8', fontSize: '9px', fontWeight: 'bold' }}
                    itemStyle={{ color: '#10B981', fontSize: '10px', fontWeight: 'bold' }}
                  />
                  <defs>
                    <linearGradient id={`colorTraffic-${listing.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="traffic" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill={`url(#colorTraffic-${listing.id})`} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

      </div>

      {/* Footer (Price Tag and CTA Buttons) */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/10 flex items-center justify-between gap-3 mt-auto">
        <div className="flex flex-col leading-none">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Post Price</span>
          <span className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
            {currencySymbol}{priceInSelectedCurrency}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-grow justify-end">
          <button
            onClick={() => onAddToCart(listing)}
            className={`p-2.5 rounded-xl border transition ${
              isInCart
                ? 'bg-emerald-500 border-emerald-500 text-white'
                : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900'
            }`}
            title={isInCart ? "Remove from cart" : "Add to cart"}
          >
            {isInCart ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
          </button>
          
          <button
            onClick={() => onInstantBuy(listing)}
            className="px-3.5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl transition shadow-xs hover:shadow-md cursor-pointer flex-grow text-center"
          >
            Direct Buy
          </button>
        </div>
      </div>

    </div>
  );
};
