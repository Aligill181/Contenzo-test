import React, { useState } from 'react';
import { OrderCard } from '../components/OrderCard';
import { WalletSystem } from '../components/WalletSystem';
import { ChatSystem } from '../components/ChatSystem';
import { Order, Listing, WalletTransaction, Chat, Message, SupportTicket, User, OrderStatus } from '../types';
import { 
  ShoppingBag, 
  Wallet, 
  MessageSquare, 
  Heart, 
  LifeBuoy, 
  PlusCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FolderOpen,
  ArrowRight,
  ShieldAlert,
  Send
} from 'lucide-react';

interface BuyerDashboardProps {
  currentUser: User;
  orders: Order[];
  listings: Listing[];
  wishlist: Listing[];
  transactions: WalletTransaction[];
  chats: Chat[];
  messages: Message[];
  supportTickets: SupportTicket[];
  onDeposit: (amount: number, method: string) => void;
  onSendMessage: (chatId: string, text: string, attachmentName?: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus, publishedUrl?: string, content?: string) => void;
  onAddReview: (orderId: string, listingId: string, rating: number, comment: string) => void;
  onAddSupportTicket: (subject: string, message: string, category: 'Billing' | 'Order Issue' | 'Technical' | 'General') => void;
  onAddTicketReply: (ticketId: string, replyText: string) => void;
  onToggleWishlist: (listing: Listing) => void;
  currencySymbol: string;
  currencyRate: number;
}

export const BuyerDashboard: React.FC<BuyerDashboardProps> = ({
  currentUser,
  orders,
  listings,
  wishlist,
  transactions,
  chats,
  messages,
  supportTickets,
  onDeposit,
  onSendMessage,
  onUpdateOrderStatus,
  onAddReview,
  onAddSupportTicket,
  onAddTicketReply,
  onToggleWishlist,
  currencySymbol,
  currencyRate
}) => {
  const [activePanel, setActivePanel] = useState<'orders' | 'wallet' | 'chat' | 'wishlist' | 'tickets'>('orders');
  
  // Support ticket form state
  const [showNewTicketForm, setShowNewTicketForm] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState<'Billing' | 'Order Issue' | 'Technical' | 'General'>('Billing');
  const [ticketMessage, setTicketMessage] = useState('');
  
  // Individual ticket detail expansion
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [ticketReplyText, setTicketReplyText] = useState('');

  // Filter Buyer orders
  const buyerOrders = orders.filter(o => o.buyerId === currentUser.id);

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;

    onAddSupportTicket(ticketSubject, ticketCategory, ticketMessage);
    setTicketSubject('');
    setTicketMessage('');
    setShowNewTicketForm(false);
    alert("Support Ticket created and submitted for engineering triage.");
  };

  const handleReplySubmit = (e: React.FormEvent, ticketId: string) => {
    e.preventDefault();
    if (!ticketReplyText.trim()) return;

    onAddTicketReply(ticketId, ticketReplyText);
    setTicketReplyText('');
  };

  const selectedTicket = supportTickets.find(t => t.id === selectedTicketId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* Title section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Buyer Command Center
          </h1>
          <p className="text-sm text-slate-400">Welcome back, {currentUser.name}. Manage guest post orders, track escrow transactions, and support tickets.</p>
        </div>

        {/* Dashboard Switcher Bar */}
        <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
          {[
            { id: 'orders', label: 'Campaign Orders', count: buyerOrders.length, icon: <ShoppingBag className="h-4 w-4" /> },
            { id: 'wallet', label: 'Wallet Account', count: 0, icon: <Wallet className="h-4 w-4" /> },
            { id: 'chat', label: 'Publisher Chat', count: 0, icon: <MessageSquare className="h-4 w-4" /> },
            { id: 'wishlist', label: 'Wishlist', count: wishlist.length, icon: <Heart className="h-4 w-4" /> },
            { id: 'tickets', label: 'Help Tickets', count: supportTickets.length, icon: <LifeBuoy className="h-4 w-4" /> }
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

      {/* Main active boards */}
      <div className="space-y-6">
        
        {/* Panel A: Orders Tracker */}
        {activePanel === 'orders' && (
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Active Placement Pipelines ({buyerOrders.length})
            </h3>
            
            {buyerOrders.length === 0 ? (
              <div className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-16 text-center rounded-2xl space-y-3">
                <ShoppingBag className="h-10 w-10 text-slate-350 mx-auto" />
                <span className="text-xs font-bold text-slate-400 block">No placements ordered yet.</span>
                <p className="text-[11px] text-slate-400 leading-normal max-w-sm mx-auto">Explore our marketplace directory to book high-DA domains without middleman costs.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {buyerOrders.map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    role="buyer"
                    onUpdateStatus={onUpdateOrderStatus}
                    onAddReview={onAddReview}
                    currencySymbol={currencySymbol}
                    currencyRate={currencyRate}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Panel B: Wallet Accounting */}
        {activePanel === 'wallet' && (
          <WalletSystem
            user={currentUser}
            transactions={transactions}
            onDeposit={onDeposit}
            currencySymbol={currencySymbol}
            currencyRate={currencyRate}
          />
        )}

        {/* Panel C: Live Inbox Chat */}
        {activePanel === 'chat' && (
          <ChatSystem
            currentUser={currentUser}
            chats={chats}
            messages={messages}
            onSendMessage={onSendMessage}
          />
        )}

        {/* Panel D: Starred Wishlist */}
        {activePanel === 'wishlist' && (
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Starred Website Directory ({wishlist.length})
            </h3>
            
            {wishlist.length === 0 ? (
              <div className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-16 text-center rounded-2xl space-y-3">
                <Heart className="h-10 w-10 text-slate-350 mx-auto" />
                <span className="text-xs font-bold text-slate-400 block">Wishlist is empty.</span>
                <p className="text-[11px] text-slate-400 max-w-xs mx-auto">Click the star badge on catalog cards while browsing the marketplace directory to bookmark publishers.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {wishlist.map(listing => {
                  const itemPrice = Math.round(listing.price * currencyRate);

                  return (
                    <div key={listing.id} className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{listing.logo}</span>
                          <span className="text-xs font-bold text-slate-800 dark:text-white font-mono lowercase">{listing.domain}</span>
                        </div>
                        <button
                          onClick={() => onToggleWishlist(listing)}
                          className="text-rose-500 hover:text-slate-400 p-1 border border-rose-500/10 bg-rose-500/5 rounded-lg transition"
                        >
                          <Heart className="h-4 w-4 fill-current" />
                        </button>
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">{listing.description}</p>
                      
                      <div className="flex items-center justify-between text-[11px] pt-3 border-t border-slate-50 dark:border-slate-900">
                        <span className="text-slate-400 font-semibold font-mono">Visits: {(listing.traffic).toLocaleString()}</span>
                        <span className="text-xs font-black text-slate-800 dark:text-white font-mono">{currencySymbol}{itemPrice}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Panel E: Support Tickets */}
        {activePanel === 'tickets' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left list (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Your Help Tickets</h3>
                <button
                  onClick={() => {
                    setShowNewTicketForm(true);
                    setSelectedTicketId(null);
                  }}
                  className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase px-3 py-1.5 rounded-lg transition"
                >
                  <PlusCircle className="h-4 w-4" /> Open New Ticket
                </button>
              </div>

              <div className="border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-850 bg-white dark:bg-slate-950">
                {supportTickets.length === 0 ? (
                  <div className="p-12 text-center text-xs text-slate-400">
                    No active support requests.
                  </div>
                ) : (
                  supportTickets.map(t => {
                    const isSelected = t.id === selectedTicketId;

                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          setSelectedTicketId(t.id);
                          setShowNewTicketForm(false);
                        }}
                        className={`w-full p-4 text-left block hover:bg-slate-50 dark:hover:bg-slate-900 transition ${
                          isSelected ? 'bg-emerald-500/5 dark:bg-emerald-500/10 border-l-4 border-l-emerald-500' : ''
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate max-w-[70%]">
                            {t.subject}
                          </span>
                          <span className={`text-[9px] font-bold uppercase py-0.5 px-2 rounded-full ${
                            t.status === 'open' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {t.status}
                          </span>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Ref: {t.id} • {t.category}</span>
                          <span>{t.createdAt}</span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Display Board (7 cols) */}
            <div className="lg:col-span-7">
              {showNewTicketForm && (
                <form onSubmit={handleTicketSubmit} className="bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                    Open Engineering Support Ticket
                  </h4>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-slate-400 block mb-1">Issue Category</label>
                      <select
                        value={ticketCategory}
                        onChange={(e) => setTicketCategory(e.target.value as any)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-700 dark:text-slate-350"
                      >
                        <option value="Billing">Billing & Deposits</option>
                        <option value="Order Issue">Order Placements / Publisher issue</option>
                        <option value="Technical">Technical Bugs</option>
                        <option value="General">General Inquiries</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-400 block mb-1.5">Subject Headline</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Deposit not displaying in my available balance"
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 rounded-xl p-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-400 block mb-1.5">Detailed message</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Provide details of your query, including transaction IDs or guest post domains..."
                        value={ticketMessage}
                        onChange={(e) => setTicketMessage(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 dark:text-slate-200"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                  >
                    Submit Support Ticket
                  </button>
                </form>
              )}

              {selectedTicket && (
                <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[460px]">
                  
                  {/* Ticket Header */}
                  <div className="p-4 bg-slate-50/50 dark:bg-slate-900/10 border-b border-slate-100 dark:border-slate-850 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">Ticket Ref: {selectedTicket.id}</span>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white block truncate">{selectedTicket.subject}</h4>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-full uppercase tracking-wider">{selectedTicket.category}</span>
                  </div>

                  {/* Reply timeline scrolls */}
                  <div className="flex-grow overflow-y-auto p-5 space-y-4">
                    {/* User original question */}
                    <div className="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-850">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-extrabold text-slate-700 dark:text-slate-300">You (Original Query)</span>
                        <span className="text-[9px] text-slate-400">{selectedTicket.createdAt}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 italic">
                        "{selectedTicket.message}"
                      </p>
                    </div>

                    {/* Replies mapping */}
                    {selectedTicket.replies.map((reply, idx) => {
                      const isAdmin = reply.senderRole === 'admin' || reply.senderRole === 'Support Team';

                      return (
                        <div key={idx} className={`flex ${isAdmin ? 'justify-start' : 'justify-end'}`}>
                          <div className={`p-3 max-w-[85%] rounded-xl text-xs ${
                            isAdmin 
                              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-400' 
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-300'
                          }`}>
                            <div className="flex items-center justify-between gap-4 mb-1">
                              <span className="font-extrabold text-[10px] opacity-80">{reply.senderName} ({reply.senderRole})</span>
                              <span className="text-[9px] opacity-50">{reply.createdAt}</span>
                            </div>
                            <p className="leading-relaxed font-medium">{reply.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Add reply input form */}
                  {selectedTicket.status === 'open' && (
                    <form onSubmit={(e) => handleReplySubmit(e, selectedTicket.id)} className="p-4 border-t border-slate-100 dark:border-slate-850 bg-slate-50/50 flex gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Type ticket update..."
                        value={ticketReplyText}
                        onChange={(e) => setTicketReplyText(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500"
                      />
                      <button
                        type="submit"
                        className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-lg transition"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </div>
              )}

              {!showNewTicketForm && !selectedTicket && (
                <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl h-[460px] flex flex-col items-center justify-center text-center p-8 text-slate-400">
                  <LifeBuoy className="h-10 w-10 text-emerald-400 mb-2 animate-spin-slow" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Triage Desk Panel</span>
                  <p className="text-[11px] text-slate-400 mt-1 max-w-xs">Select any support ticket on the left index, or click "Open New Ticket" to reach our engineering and billing staff.</p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
