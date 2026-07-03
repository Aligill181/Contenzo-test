import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, ShieldCheck, Filter, RefreshCw } from 'lucide-react';

interface FiltersState {
  searchQuery: string;
  minTraffic: number;
  maxPrice: number;
  minDa: number;
  minDr: number;
  maxSpam: number;
  country: string;
  language: string;
  category: string;
  linkType: string;
  casino: boolean;
  crypto: boolean;
  cbd: boolean;
  betting: boolean;
  adult: boolean;
}

interface SearchFiltersProps {
  filters: FiltersState;
  onChange: (filters: FiltersState) => void;
  onReset: () => void;
  availableCategories: string[];
  availableCountries: string[];
  availableLanguages: string[];
  totalResults: number;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onChange,
  onReset,
  availableCategories,
  availableCountries,
  availableLanguages,
  totalResults,
}) => {
  const handleFilterChange = (key: keyof FiltersState, value: any) => {
    onChange({
      ...filters,
      [key]: value
    });
  };

  const handleNicheToggle = (key: 'casino' | 'crypto' | 'cbd' | 'betting' | 'adult') => {
    handleFilterChange(key, !filters[key]);
  };

  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl shadow-sm overflow-hidden p-6 font-sans">
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100 dark:border-slate-900">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-emerald-500" />
          <span className="text-sm font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">
            Filters & Refinement
          </span>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <RefreshCw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="space-y-6">
        
        {/* Keyword Search */}
        <div>
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1.5">
            Domain Search
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. techradar.co.uk"
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 rounded-xl py-2 pl-9 pr-4 text-xs font-medium text-slate-850 dark:text-slate-200 placeholder-slate-400"
            />
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Category Selector */}
        <div>
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1.5">
            Website Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-700 dark:text-slate-300"
          >
            <option value="">All Categories</option>
            {availableCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Price Slider */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              Maximum Price
            </label>
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
              £{filters.maxPrice}
            </span>
          </div>
          <input
            type="range"
            min="50"
            max="1000"
            step="10"
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>£50</span>
            <span>£1,000</span>
          </div>
        </div>

        {/* Organic Traffic Slider */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              Min Monthly Organic Traffic
            </label>
            <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
              {(filters.minTraffic / 1000).toFixed(0)}K+
            </span>
          </div>
          <input
            type="range"
            min="5000"
            max="1000000"
            step="5000"
            value={filters.minTraffic}
            onChange={(e) => handleFilterChange('minTraffic', Number(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
            <span>5K</span>
            <span>1M</span>
          </div>
        </div>

        {/* Authority Metrics (Two Column Grid) */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Min Moz DA
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={filters.minDa === 0 ? '' : filters.minDa}
              placeholder="0"
              onChange={(e) => handleFilterChange('minDa', Number(e.target.value))}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-slate-200"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Min Ahrefs DR
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={filters.minDr === 0 ? '' : filters.minDr}
              placeholder="0"
              onChange={(e) => handleFilterChange('minDr', Number(e.target.value))}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        {/* Spam Score limit */}
        <div>
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1.5">
            Max Spam Score (0 - 30%)
          </label>
          <input
            type="range"
            min="1"
            max="30"
            value={filters.maxSpam}
            onChange={(e) => handleFilterChange('maxSpam', Number(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
            <span>{filters.maxSpam}% Limit</span>
            <span>30% Max</span>
          </div>
        </div>

        {/* Demographics / Geo Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Country
            </label>
            <select
              value={filters.country}
              onChange={(e) => handleFilterChange('country', e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-700 dark:text-slate-300"
            >
              <option value="">Any</option>
              {availableCountries.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Language
            </label>
            <select
              value={filters.language}
              onChange={(e) => handleFilterChange('language', e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-700 dark:text-slate-300"
            >
              <option value="">Any</option>
              {availableLanguages.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Link Type Attributes */}
        <div>
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1.5">
            Link Attribute
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {['', 'DoFollow', 'Sponsored'].map(attr => (
              <button
                key={attr}
                onClick={() => handleFilterChange('linkType', attr)}
                className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition ${
                  filters.linkType === attr
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-800 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400'
                }`}
              >
                {attr === '' ? 'Any' : attr}
              </button>
            ))}
          </div>
        </div>

        {/* Allowed Niches Badges Toggles */}
        <div className="border-t border-slate-100 dark:border-slate-900 pt-4">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-2">
            Target Niche Permissions
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'casino', label: '🎰 Casino' },
              { id: 'crypto', label: '🪙 Crypto' },
              { id: 'cbd', label: '🌿 CBD' },
              { id: 'betting', label: '🎲 Betting' },
              { id: 'adult', label: '🔞 Adult' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleNicheToggle(item.id as any)}
                className={`py-1.5 px-3 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition ${
                  filters[item.id as keyof FiltersState]
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-slate-350 dark:hover:border-slate-700'
                }`}
              >
                <span>{item.label}</span>
                {filters[item.id as keyof FiltersState] && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                )}
              </button>
            ))}
          </div>
        </div>

      </div>

      <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3 mt-6 border border-slate-100 dark:border-slate-900 text-center">
        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Filtered Results</span>
        <span className="text-xl font-extrabold text-emerald-500">{totalResults} Sites Available</span>
      </div>
    </div>
  );
};
