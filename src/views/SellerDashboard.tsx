import React, { useState } from 'react';
import { OrderCard } from '../components/OrderCard';
import { WalletSystem } from '../components/WalletSystem';
import { ChatSystem } from '../components/ChatSystem';
import { Order, Listing, WalletTransaction, Chat, Message, User, OrderStatus, WithdrawRequest } from '../types';
import { 
  Briefcase, 
  Wallet, 
  MessageSquare, 
  PlusCircle, 
  TrendingUp, 
  Star, 
  CheckCircle, 
  Hourglass,
  Sliders,
  DollarSign,
  Layers,
  Globe
} from 'lucide-react';

interface SellerDashboardProps {
  currentUser: User;
  orders: Order[];
  listings: Listing[];
  transactions: WalletTransaction[];
  withdrawRequests: WithdrawRequest[];
  chats: Chat[];
  messages: Message[];
  onAddListing: (listingData: Omit<Listing, 'id' | 'sellerId' | 'sellerName' | 'sellerRating' | 'verified' | 'approved' | 'createdAt'>) => void;
  onSendMessage: (chatId: string, text: string, attachmentName?: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus, publishedUrl?: string, content?: string) => void;
  onDeposit: (amount: number, method: string) => void;
  onRequestWithdraw: (amount: number, method: string, details: string) => void;
  currencySymbol: string;
  currencyRate: number;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  currentUser,
  orders,
  listings,
  transactions,
  withdrawRequests,
  chats,
  messages,
  onAddListing,
  onSendMessage,
  onUpdateOrderStatus,
  onDeposit,
  onRequestWithdraw,
  currencySymbol,
  currencyRate
}) => {
  const [activePanel, setActivePanel] = useState<'listings' | 'orders' | 'wallet' | 'chat'>('listings');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  // Listing form state
  const [domain, setDomain] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(150);
  const [traffic, setTraffic] = useState<number>(20000);
  const [da, setDa] = useState<number>(30);
  const [dr, setDr] = useState<number>(35);
  const [tf, setTf] = useState<number>(15);
  const [cf, setCf] = useState<number>(18);
  const [spamScore, setSpamScore] = useState<number>(1);
  const [country, setCountry] = useState('United Kingdom');
  const [language, setLanguage] = useState('English');
  const [categoriesText, setCategoriesText] = useState('Technology, SaaS');
  const [turnaroundTime, setTurnaroundTime] = useState('2 Days');
  const [linkType, setLinkType] = useState<'DoFollow' | 'NoFollow' | 'Sponsored'>('DoFollow');
  const [homepageLink, setHomepageLink] = useState(false);
  const [casino, setCasino] = useState(false);
  const [crypto, setCrypto] = useState(false);
  const [cbd, setCbd] = useState(false);
  const [betting, setBetting] = useState(false);
  const [adult, setAdult] = useState(false);

  // Filter seller's listings and orders
  const sellerListings = listings.filter(l => l.sellerId === currentUser.id);
  const sellerOrders = orders.filter(o => o.sellerId === currentUser.id);

  const pendingEscrow = sellerOrders
    .filter(o => o.status !== 'published' && o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalEarned = sellerOrders
    .filter(o => o.status === 'published')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const handleAddListingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim() || !title.trim() || !description.trim()) return;

    // Parse categories CSV
    const categories = categoriesText.split(',').map(c => c.trim()).filter(Boolean);

    onAddListing({
      domain: domain.toLowerCase().trim(),
      logo: '🌐',
      title,
      description,
      screenshot: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      traffic,
      trafficHistory: [
        { name: 'Jan', traffic: Math.round(traffic * 0.8) },
        { name: 'Feb', traffic: Math.round(traffic * 0.9) },
        { name: 'Mar', traffic },
      ],
      da,
      dr,
      tf,
      cf,
      spamScore,
      price,
      categories,
      country,
      language,
      acceptsCasino: casino,
      acceptsCrypto: crypto,
      acceptsCbd: cbd,
      acceptsBetting: betting,
      acceptsAdult: adult,
      turnaroundTime,
      linkType,
      homepageLink,
    });

    // Reset form states
    setDomain('');
    setTitle('');
    setDescription('');
    setShowAddListingForm(false);
    alert("Website submitted to Admin Quality Moderation Queue successfully.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* Title section with quick numbers board */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Publisher Studio Portal
          </h1>
          <p className="text-sm text-slate-400">Welcome, {currentUser.name}. Manage your listed websites, process guest post orders, and track payout balances.</p>
        </div>

        <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
          {[
            { id: 'listings', label: 'Domain Listings', count: sellerListings.length, icon: <Layers className="h-4 w-4" /> },
            { id: 'orders', label: 'Client Orders', count: sellerOrders.length, icon: <Briefcase className="h-4 w-4" /> },
            { id: 'wallet', label: 'Payout Wallet', count: 0, icon: <Wallet className="h-4 w-4" /> },
            { id: 'chat', label: 'Direct Messages', count: 0, icon: <MessageSquare className="h-4 w-4" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActivePanel(tab.id as any)}
              className={`flex items-center gap-1.5 py-2 px-3.5 rounded-xl text-xs font-extrabold uppercase transition ${
                activePanel === tab.id
                  ? 'bg-white dark:bg-slate-950 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-850 dark:hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span className="text-[9px] bg-slate-200 dark:bg-slate-850 text-slate-700 dark:text-slate-400 font-bold h-4 min-w-4 px-1 rounded-full flex items-center justify-center">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Seller overview stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Earned Revenue</span>
            <span className="text-lg font-extrabold text-slate-850 dark:text-white font-mono">{currencySymbol}{(totalEarned * currencyRate).toFixed(2)}</span>
          </div>
          <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">💵</div>
        </div>

        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Escrow Secured</span>
            <span className="text-lg font-extrabold text-slate-850 dark:text-white font-mono">{currencySymbol}{(pendingEscrow * currencyRate).toFixed(2)}</span>
          </div>
          <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">🔒</div>
        </div>

        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Completed Placements</span>
            <span className="text-lg font-extrabold text-slate-850 dark:text-white font-mono">
              {sellerOrders.filter(o => o.status === 'published').length}
            </span>
          </div>
          <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">✓</div>
        </div>

        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Seller rating</span>
            <span className="text-lg font-extrabold text-slate-850 dark:text-white font-mono flex items-center gap-1">4.9 <Star className="h-4 w-4 fill-amber-500 text-amber-500" /></span>
          </div>
          <div className="p-2 bg-rose-500/10 text-rose-500 rounded-lg">⭐</div>
        </div>
      </div>

      {/* Main active sub-boards */}
      <div className="space-y-6">
        
        {/* Panel A: Domain Listings */}
        {activePanel === 'listings' && (
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Your Registered Websites ({sellerListings.length})
              </h3>
              <button
                onClick={() => setShowAddListingForm(!showAddListingForm)}
                className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" /> Add website listing
              </button>
            </div>

            {/* Create listing form modal */}
            {showAddListingForm && (
              <form onSubmit={handleAddListingSubmit} className="bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-800 p-6 rounded-2xl shadow-md space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-900 pb-3">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">List New Domain Placements</h4>
                  <p className="text-xs text-slate-400">Submit your domain details. All domains undergo quality audits before indexation.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Website Domain Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. techradar.co.uk"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs focus:outline-none focus:border-emerald-500 font-mono lowercase text-slate-800 dark:text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Placements Title Headline</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. TechRadar - Modern Technology blog"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Placements Price ({currencySymbol})</label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs focus:outline-none focus:border-emerald-500 font-bold font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Moz DA Score</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={100}
                      value={da}
                      onChange={(e) => setDa(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Ahrefs DR Score</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={100}
                      value={dr}
                      onChange={(e) => setDr(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Monthly Organic Traffic</label>
                    <input
                      type="number"
                      required
                      min={500}
                      value={traffic}
                      onChange={(e) => setTraffic(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Spam Score (0 - 100%)</label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={100}
                      value={spamScore}
                      onChange={(e) => setSpamScore(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Majestic TF</label>
                    <input
                      type="number"
                      value={tf}
                      onChange={(e) => setTf(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Majestic CF</label>
                    <input
                      type="number"
                      value={cf}
                      onChange={(e) => setCf(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Country Location</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Language</label>
                    <input
                      type="text"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Categories (Comma separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Technology, SaaS, Artificial Intelligence"
                      value={categoriesText}
                      onChange={(e) => setCategoriesText(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Turnaround Time</label>
                    <input
                      type="text"
                      value={turnaroundTime}
                      onChange={(e) => setTurnaroundTime(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Link Placement Type</label>
                    <select
                      value={linkType}
                      onChange={(e) => setLinkType(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-700 dark:text-slate-350"
                    >
                      <option value="DoFollow">DoFollow Link</option>
                      <option value="NoFollow">NoFollow Link</option>
                      <option value="Sponsored">Sponsored Tag</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1.5">Domain Description Summary</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide a detailed editorial summary of your website, describing guest post niches, content rules, and reach details..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Accepted target niches */}
                <div>
                  <span className="text-xs font-bold text-slate-400 block mb-2">Toggle Allowed Niches Placement Permissions</span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'casino', label: '🎰 Casino Placements', value: casino, setter: setCasino },
                      { id: 'crypto', label: '🪙 Crypto Placements', value: crypto, setter: setCrypto },
                      { id: 'cbd', label: '🌿 CBD Placements', value: cbd, setter: setCbd },
                      { id: 'betting', label: '🎲 Sports Betting', value: betting, setter: setBetting },
                      { id: 'adult', label: '🔞 Relationship Wellness', value: adult, setter: setAdult }
                    ].map(n => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => n.setter(!n.value)}
                        className={`py-1.5 px-3 rounded-full text-xs font-bold border flex items-center gap-1.5 transition ${
                          n.value
                            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500'
                        }`}
                      >
                        {n.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddListingForm(false)}
                    className="w-1/3 py-2.5 border border-slate-350 dark:border-slate-700 text-xs font-bold uppercase rounded-xl hover:bg-slate-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                  >
                    Submit Publisher Domain Placements
                  </button>
                </div>

              </form>
            )}

            {/* List current publisher listings */}
            <div className="border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-850 bg-white dark:bg-slate-950">
              {sellerListings.length === 0 ? (
                <div className="p-12 text-center text-xs text-slate-400">
                  No registered domains found. Click "Add website listing" to submit your first domain.
                </div>
              ) : (
                sellerListings.map(listing => (
                  <div key={listing.id} className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{listing.logo}</span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-slate-850 dark:text-white font-mono lowercase">{listing.domain}</span>
                          <span className={`text-[9px] font-bold uppercase py-0.5 px-2 rounded-full ${
                            listing.approved ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-500'
                          }`}>
                            {listing.approved ? 'Indexed live' : 'Moderation Queue'}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 block font-medium mt-0.5">
                          Visits: {(listing.traffic).toLocaleString()} • DA {listing.da} • DR {listing.dr}
                        </span>
                      </div>
                    </div>

                    <div className="text-right flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-50">
                      <div className="text-left sm:text-right">
                        <span className="text-[9px] text-slate-400 block font-bold uppercase">Price per Post</span>
                        <span className="text-sm font-extrabold text-slate-850 dark:text-white font-mono">{currencySymbol}{Math.round(listing.price * currencyRate)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* Panel B: Client Orders */}
        {activePanel === 'orders' && (
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Your Guest Post Placements ({sellerOrders.length})
            </h3>

            {sellerOrders.length === 0 ? (
              <div className="bg-white dark:bg-slate-950 border border-slate-150 p-16 text-center rounded-2xl space-y-2">
                <Briefcase className="h-10 w-10 text-slate-300 mx-auto" />
                <span className="text-xs font-bold text-slate-400 block">No placement requests received.</span>
                <p className="text-[11px] text-slate-400 leading-normal max-w-sm mx-auto">Optimize your listing descriptions and authority metrics to capture buyer interest.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {sellerOrders.map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    role="seller"
                    onUpdateStatus={onUpdateOrderStatus}
                    currencySymbol={currencySymbol}
                    currencyRate={currencyRate}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Panel C: Payout Wallet and Request Withdrawal */}
        {activePanel === 'wallet' && (
          <WalletSystem
            user={currentUser}
            transactions={transactions}
            withdrawRequests={withdrawRequests}
            onDeposit={onDeposit}
            onRequestWithdraw={onRequestWithdraw}
            currencySymbol={currencySymbol}
            currencyRate={currencyRate}
          />
        )}

        {/* Panel D: Live Buyer Messages */}
        {activePanel === 'chat' && (
          <ChatSystem
            currentUser={currentUser}
            chats={chats}
            messages={messages}
            onSendMessage={onSendMessage}
          />
        )}

      </div>

    </div>
  );
};
