import React, { useState } from 'react';
import { KBArticle } from '../types';
import { 
  ArrowLeft, 
  BookOpen, 
  Search, 
  HelpCircle, 
  ChevronRight, 
  Zap, 
  ShieldCheck, 
  Coins, 
  TrendingUp,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

interface KnowledgeBaseViewProps {
  articles: KBArticle[];
}

export const KnowledgeBaseView: React.FC<KnowledgeBaseViewProps> = ({ articles }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Getting Started', 'Escrow & Wallets', 'Link Auditing', 'Sellers Handbook'];

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Getting Started': return <Zap className="h-5 w-5 text-emerald-500" />;
      case 'Escrow & Wallets': return <Coins className="h-5 w-5 text-emerald-500" />;
      case 'Link Auditing': return <TrendingUp className="h-5 w-5 text-emerald-500" />;
      default: return <BookOpen className="h-5 w-5 text-emerald-500" />;
    }
  };

  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedArticle = articles.find(a => a.id === selectedArticleId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-12">
      
      {selectedArticle ? (
        /* Full Documentation View */
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
          <button
            onClick={() => setSelectedArticleId(null)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Documentation Index
          </button>

          <div className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xs">
            <div className="flex items-center gap-2">
              {getCategoryIcon(selectedArticle.category)}
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                {selectedArticle.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {selectedArticle.title}
            </h1>

            <div className="prose prose-sm dark:prose-invert text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-4 pt-4 border-t border-slate-50 dark:border-slate-900">
              <p className="font-semibold text-slate-800 dark:text-white">
                This comprehensive guide explains the core specifications, steps, and procedures configured in the Contenzo peer-to-peer marketplace. Follow these steps to optimize your guest post outreach safety.
              </p>
              
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-4">Core Principles</h4>
              <p>
                All users transact directly on the database directory index. Traditional broker fees are bypassable, connecting direct brands with authentic domain administrators safely.
              </p>
              <p>
                To maintain editorial quality, publishers verify that target URLs align with their niche allowance configurations. Ensure your backlinks target relevant resources and avoid artificial keyword stuffing.
              </p>

              <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-4">Escrow Protections</h4>
              <p>
                Escrow balances act as security locks. Once orders are initiated, the capital is secured. The developer/publisher accepts, drafts, and submits the placement for client approval. Funds are only transferred after client verification, protecting both campaign capital and publisher editorial rights.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Documentation Portal Index */
        <div className="space-y-12">
          
          {/* Welcome search hero */}
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Documentation & Support</span>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">How can we help you today?</h1>
            
            {/* search box */}
            <div className="p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md flex items-center gap-2">
              <Search className="h-5 w-5 text-slate-400 flex-shrink-0 ml-2" />
              <input
                type="text"
                placeholder="Search tutorials, escrow rules, payout steps..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-xs sm:text-sm font-semibold text-slate-800 dark:text-white py-1.5"
              />
            </div>
          </div>

          {/* Quick link Category boxes */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { cat: 'Getting Started', desc: 'Create account, verify email & currency rules.', icon: <Zap className="h-5 w-5" /> },
              { cat: 'Escrow & Wallets', desc: 'Funding cards, deposit logs & withdrawal times.', icon: <Coins className="h-5 w-5" /> },
              { cat: 'Link Auditing', desc: 'Continuous index checks and crawling updates.', icon: <TrendingUp className="h-5 w-5" /> },
              { cat: 'Sellers Handbook', desc: 'Listing parameters, turnaround, & content drafts.', icon: <BookOpen className="h-5 w-5" /> }
            ].map((box, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedCategory(box.cat)}
                className={`bg-white dark:bg-slate-950 border p-5 rounded-2xl shadow-xs hover:shadow-md transition cursor-pointer space-y-2 text-left ${
                  selectedCategory === box.cat ? 'border-emerald-500 bg-emerald-500/5' : 'border-slate-150 dark:border-slate-850'
                }`}
              >
                <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl w-max">{box.icon}</div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">{box.cat}</h4>
                <p className="text-[10px] text-slate-400 leading-normal">{box.desc}</p>
              </div>
            ))}
          </div>

          {/* Category Tabs list and Article list */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            
            {/* Category chips sidebar list (3 cols) */}
            <div className="lg:col-span-3 space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">Subject Directories</span>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-bold transition flex items-center justify-between ${
                    selectedCategory === cat
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>

            {/* Articles list (9 cols) */}
            <div className="lg:col-span-9 space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">Available Tutorials ({filteredArticles.length})</span>
              
              <div className="border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-850 bg-white dark:bg-slate-950">
                {filteredArticles.length === 0 ? (
                  <div className="p-12 text-center text-xs text-slate-400">
                    No articles found matching that search.
                  </div>
                ) : (
                  filteredArticles.map(art => (
                    <button
                      key={art.id}
                      onClick={() => setSelectedArticleId(art.id)}
                      className="w-full p-4 text-left block hover:bg-slate-50 dark:hover:bg-slate-900 transition flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <HelpCircle className="h-4.5 w-4.5 text-slate-400" />
                        <div>
                          <span className="text-xs font-extrabold text-slate-850 dark:text-white block">{art.title}</span>
                          <span className="text-[9px] bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 py-0.5 px-2 rounded font-bold uppercase tracking-wider block w-max mt-1">
                            {art.category}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-300" />
                    </button>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* Contact Details Board (UK Address & Phone UK registered as specified) */}
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-850 p-6 sm:p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Direct Contact Support</span>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Contenzo UK Head Office</h4>
              <p className="text-[11px] text-slate-400">Our customer team replies within 4 business hours.</p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-350 font-bold">
              <div className="flex items-center gap-2"><Mail className="h-4.5 w-4.5 text-emerald-500" /> hello@contenzo.co.uk</div>
              <div className="flex items-center gap-2"><Phone className="h-4.5 w-4.5 text-emerald-500" /> +44 7716 719861</div>
            </div>

            <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-350 font-bold">
              <MapPin className="h-5 w-5 text-emerald-500 flex-shrink-0" />
              <span>9 Kings Hall, Oldham,<br />OL8 1DP, United Kingdom<br /><span className="text-[10px] text-slate-400">Registered Office VAT GB771671986</span></span>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
