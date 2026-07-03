import React, { useState } from 'react';
import { BlogArticle } from '../types';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Clock, 
  Search, 
  ArrowRight,
  Bookmark,
  Share2
} from 'lucide-react';

interface BlogViewProps {
  articles: BlogArticle[];
}

export const BlogView: React.FC<BlogViewProps> = ({ articles }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const categories = ['All', ...Array.from(new Set(articles.map(a => a.category)))];

  // Filtering blog articles
  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          article.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedArticle = articles.find(a => a.id === selectedArticleId);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans">
      
      {selectedArticle ? (
        /* Full Article Read Mode */
        <article className="max-w-3xl mx-auto space-y-8 animate-fade-in">
          
          {/* Back button */}
          <button
            onClick={() => setSelectedArticleId(null)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Insights Hub
          </button>

          {/* Featured Metadata */}
          <div className="space-y-4">
            <span className="inline-block bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
              {selectedArticle.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight leading-tight">
              {selectedArticle.title}
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed italic">
              "{selectedArticle.summary}"
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-b border-slate-100 dark:border-slate-900 py-3 text-xs text-slate-400 font-bold">
              <span className="flex items-center gap-1.5"><User className="h-4 w-4 text-emerald-500" /> By {selectedArticle.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-emerald-500" /> {selectedArticle.createdAt}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-emerald-500" /> {selectedArticle.readTime}</span>
            </div>
          </div>

          {/* Banner Graphic Placeholder with nice premium gradients */}
          <div className="h-64 sm:h-80 bg-linear-to-r from-emerald-500/20 to-teal-500/20 rounded-3xl relative overflow-hidden flex items-center justify-center">
            <span className="text-5xl">📰</span>
            <div className="absolute inset-0 bg-slate-950/20"></div>
          </div>

          {/* Rich Content Render (Structured Mock MD sections) */}
          <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
            <p className="font-semibold text-slate-800 dark:text-white text-base">
              The search engine optimization landscape is witnessing an unprecedented transition. As traditional programmatic links lose their effectiveness, publishers and digital PR outreach specialists are returning to raw basics: relevancy, editorial contextual integrity, and direct matching.
            </p>
            
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">1. Removing The Bureaucratic Middlemen</h3>
            <p>
              In traditional backlink marketing, up to 70% of capital gets dissolved inside intermediary brokers and bloated outreach agency staff. This setup delays turnaround times, blocks direct editorial communication, and forces buyer budgets upwards.
            </p>
            <p>
              By utilizing decentralized, peer-to-peer SaaS marketplaces, search managers connect directly with verified system administrators. Direct buying secures transparent, cost-effective pricing structures, allowing campaign funds to target high-DR metrics directly rather than agency payrolls.
            </p>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white">2. Establishing Bulletproof Verification</h3>
            <p>
              Securing backlinks requires ongoing audit support. Too often, guest posts are published, indexed, and subsequently deleted or tagged with 'no-follow' attributes months later. Utilizing automated crawler engines ensures placement integrity.
            </p>
            
            <blockquote className="border-l-4 border-emerald-500 pl-4 py-1 text-slate-500 italic">
              "True ranking authority comes from contextual placement longevity. Temporary or fragile backlinks trigger negative algorithmic markers on search crawler radars."
            </blockquote>

            <p>
              Contenzo's algorithmic escrow wallet ensures peace of mind: publishers are only paid once our link verification crawlers check placement active indexability, keeping both buyers and publishers completely secure.
            </p>
          </div>

          {/* Post Footer Actions */}
          <div className="border-t border-slate-100 dark:border-slate-900 pt-5 flex justify-between items-center text-xs text-slate-400 font-bold">
            <button className="flex items-center gap-1 hover:text-slate-700 transition">
              <Bookmark className="h-4 w-4 text-emerald-500" /> Save Article
            </button>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("Article URL copied to clipboard!");
              }}
              className="flex items-center gap-1 hover:text-slate-700 transition"
            >
              <Share2 className="h-4 w-4 text-emerald-500" /> Share Insights
            </button>
          </div>

        </article>
      ) : (
        /* Blog Index Grid View */
        <div className="space-y-12">
          
          {/* Header titles */}
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Outreach Insights</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">The Contenzo Insights Hub</h1>
            <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
              Discover industry audits, digital PR strategies, backlink outreach guides, and search trends curated by SEO architects.
            </p>
          </div>

          {/* Filters Bar: Search and Categories */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-850 rounded-2xl">
            
            {/* Category chips list */}
            <div className="flex flex-wrap gap-1 w-full md:w-auto">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold uppercase transition ${
                    selectedCategory === cat
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Keyword search input */}
            <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-2 w-full md:w-72">
              <Search className="h-4.5 w-4.5 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-xs font-semibold text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Articles grid */}
          {filteredArticles.length === 0 ? (
            <div className="p-16 text-center text-slate-400 text-xs font-bold border border-slate-150 rounded-2xl">
              No articles match your search parameters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredArticles.map(article => (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticleId(article.id)}
                  className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl shadow-xs hover:shadow-md hover:border-emerald-500/40 transition cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-3.5">
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold uppercase px-2 py-0.5 rounded-full block w-max">
                      {article.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-850 dark:text-white leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 dark:border-slate-900 mt-4 flex items-center justify-between text-[10px] text-slate-400 font-bold font-mono">
                    <span>{article.createdAt}</span>
                    <span className="text-xs text-emerald-600 hover:underline flex items-center gap-0.5">
                      Read story <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Newsletter Subscribe Footer Box inside Hub */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4 max-w-3xl mx-auto relative overflow-hidden">
            <span className="text-3xl block">📧</span>
            <h4 className="text-lg font-black uppercase tracking-wider">Join 12,000+ SEO Strategists</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Get weekly updates on algorithmic rank shifts, high-DR domain lists, and verified publisher discount codes directly to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-2 pt-2">
              <input
                type="email"
                required
                placeholder="Enter work email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-850 border border-slate-850 focus:outline-none focus:border-emerald-500 rounded-lg p-2 text-xs flex-grow font-semibold text-white"
              />
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase px-4 py-2 rounded-lg transition"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] text-emerald-400 font-bold">✓ Thank you! You've been subscribed to the Outreach Insights digest.</p>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
