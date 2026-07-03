import React, { useState } from 'react';
import { Listing, Order, User, Coupon } from '../types';
import { 
  Users, 
  Layers, 
  DollarSign, 
  ShieldCheck, 
  Check, 
  X, 
  Sparkles, 
  PlusCircle, 
  Trash2,
  Lock,
  BarChart2,
  Ticket
} from 'lucide-react';
import { INITIAL_COUPONS } from '../data';

interface AdminDashboardProps {
  listings: Listing[];
  orders: Order[];
  users: User[];
  coupons: Coupon[];
  onApproveListing: (listingId: string) => void;
  onRejectListing?: (listingId: string) => void;
  onAddCoupon: (coupon: Coupon) => void;
  onToggleCoupon: (code: string) => void;
  onModifyUserBalance: (userId: string, amount: number) => void;
  currencySymbol: string;
  currencyRate: number;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  listings,
  orders,
  users,
  coupons,
  onApproveListing,
  onRejectListing,
  onAddCoupon,
  onToggleCoupon,
  onModifyUserBalance,
  currencySymbol,
  currencyRate
}) => {
  const [activeTab, setActiveTab] = useState<'approvals' | 'users' | 'coupons'>('approvals');
  
  // Coupon form state
  const [newCode, setNewCode] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [value, setValue] = useState<number>(10);
  const [expiry, setExpiry] = useState('2026-12-31');

  const pendingApprovals = listings.filter(l => !l.approved);

  // Financial calculations
  const totalVolume = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const adminComissionRate = 0.15; // 15% platform commission
  const netCommissionEarnings = Math.round(totalVolume * adminComissionRate);

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || value <= 0) return;

    onAddCoupon({
      code: newCode.trim().toUpperCase(),
      discountType,
      value,
      expiryDate: expiry,
      active: true
    });

    setNewCode('');
    alert(`Promo Code ${newCode.toUpperCase()} has been created and activated site-wide.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* Page Title */}
      <div className="border-b border-slate-100 dark:border-slate-900 pb-5 mb-8">
        <span className="inline-flex items-center gap-1 bg-rose-500/10 text-rose-500 text-xs font-bold py-1 px-3 rounded-full uppercase tracking-wider mb-2">
          <Lock className="h-3 w-3" /> System Administrator Panel
        </span>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Global Marketplace Administration</h1>
        <p className="text-sm text-slate-400">Moderating registrations, verifying domain health audits, managing voucher campaigns, and platform ledgers.</p>
      </div>

      {/* Admin stats widgets row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 text-slate-700 dark:text-slate-300">
        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Transaction Volume</span>
            <span className="text-lg font-extrabold text-slate-850 dark:text-white font-mono">{currencySymbol}{(totalVolume * currencyRate).toFixed(2)}</span>
          </div>
          <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">📊</div>
        </div>

        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Net Fees (15%)</span>
            <span className="text-lg font-extrabold text-slate-850 dark:text-white font-mono">{currencySymbol}{(netCommissionEarnings * currencyRate).toFixed(2)}</span>
          </div>
          <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">💵</div>
        </div>

        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Platform Users</span>
            <span className="text-lg font-extrabold text-slate-850 dark:text-white font-mono">{users.length}</span>
          </div>
          <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">👥</div>
        </div>

        <div className="bg-white dark:bg-slate-950 border border-slate-150 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Audits Pending</span>
            <span className={`text-lg font-extrabold font-mono ${pendingApprovals.length > 0 ? 'text-amber-500 animate-pulse' : 'text-slate-800'}`}>
              {pendingApprovals.length}
            </span>
          </div>
          <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">⌛</div>
        </div>
      </div>

      {/* Sub tabs switcher */}
      <div className="flex border-b border-slate-150 dark:border-slate-850 mb-6">
        <button
          onClick={() => setActiveTab('approvals')}
          className={`py-3 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
            activeTab === 'approvals'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Moderation approvals ({pendingApprovals.length})
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`py-3 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
            activeTab === 'users'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          User Account Directory
        </button>
        <button
          onClick={() => setActiveTab('coupons')}
          className={`py-3 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
            activeTab === 'coupons'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Promotional Coupons Manager
        </button>
      </div>

      {/* Sub boards active panel content */}
      <div className="space-y-6">
        
        {/* Tab 1: Moderation approvals queue */}
        {activeTab === 'approvals' && (
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Audits and Verification approvals queue ({pendingApprovals.length})
            </h3>

            {pendingApprovals.length === 0 ? (
              <div className="bg-white dark:bg-slate-950 border border-slate-150 p-12 text-center rounded-2xl space-y-2">
                <ShieldCheck className="h-10 w-10 text-emerald-500 mx-auto" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">All audits verified!</span>
                <p className="text-[11px] text-slate-400">There are no publisher domains currently awaiting administration moderation.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-850 border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-950 rounded-2xl overflow-hidden">
                {pendingApprovals.map(listing => {
                  const listingPrice = Math.round(listing.price * currencyRate);

                  return (
                    <div key={listing.id} className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-slate-50/50 transition">
                      <div className="space-y-2 max-w-xl">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{listing.logo}</span>
                          <span className="text-xs font-extrabold font-mono lowercase">{listing.domain}</span>
                          <span className="text-[10px] text-slate-400">Submitted by: Seller sel-1</span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-2">
                          {listing.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                          <span className="bg-slate-50 dark:bg-slate-900 border border-slate-100 px-2 py-0.5 rounded">DA {listing.da}</span>
                          <span className="bg-slate-50 dark:bg-slate-900 border border-slate-100 px-2 py-0.5 rounded">DR {listing.dr}</span>
                          <span className="bg-slate-50 dark:bg-slate-900 border border-slate-100 px-2 py-0.5 rounded">Visits: {(listing.traffic).toLocaleString()}</span>
                          <span className="bg-slate-50 dark:bg-slate-900 border border-slate-100 px-2 py-0.5 rounded">Price: {currencySymbol}{listingPrice}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => onApproveListing(listing.id)}
                          className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold uppercase py-2 px-4 rounded-xl transition cursor-pointer"
                        >
                          <Check className="h-4.5 w-4.5" /> Approve Placements
                        </button>
                        <button
                          onClick={() => alert(`Placements on ${listing.domain} rejected due to domain metrics verification failure.`)}
                          className="flex items-center gap-1.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 text-xs font-bold uppercase py-2 px-4 rounded-xl transition"
                        >
                          <X className="h-4.5 w-4.5" /> Reject
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: User manager directory */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
              User Account Ledger Directory ({users.length})
            </h3>

            <div className="border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-850 bg-white dark:bg-slate-950">
              {users.map(u => {
                const isSeller = u.role === 'seller';
                const isBuyer = u.role === 'buyer';

                return (
                  <div key={u.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs font-extrabold text-slate-700 dark:text-slate-350">
                        {u.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <span className="text-xs font-extrabold text-slate-850 dark:text-white block">{u.name}</span>
                        <span className="text-[10px] text-slate-400 font-medium">Email: {u.email} • ID: {u.id}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] text-slate-400 block">Secured Balance</span>
                        <span className="font-mono text-slate-700 dark:text-slate-350">{currencySymbol}{(u.walletBalance * currencyRate).toFixed(2)}</span>
                      </div>
                      
                      <button
                        onClick={() => {
                          const amount = Number(prompt("Enter amount to credit to user wallet:"));
                          if (amount) onModifyUserBalance(u.id, amount / currencyRate);
                        }}
                        className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 py-2 px-3 rounded-lg transition"
                      >
                        + Seed Balance
                      </button>

                      <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${
                        u.role === 'admin' 
                          ? 'border-rose-500/20 bg-rose-500/10 text-rose-500' 
                          : isSeller ? 'border-amber-500/20 bg-amber-500/10 text-amber-500' : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-500'
                      }`}>
                        {u.role}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Coupons codes directory */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Create voucher form (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Generate Coupon Voucher</h3>
              
              <form onSubmit={handleCreateCoupon} className="bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1.5">Coupon Code Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. FLASH30"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-bold uppercase focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Reduction Type</label>
                    <select
                      value={discountType}
                      onChange={(e) => setDiscountType(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-bold text-slate-700 dark:text-slate-350"
                    >
                      <option value="percentage">Percentage % Off</option>
                      <option value="fixed">Fixed Currency Off</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Reduction Value</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={value}
                      onChange={(e) => setValue(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-bold font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1.5">Expiry Date</label>
                  <input
                    type="date"
                    required
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs font-mono font-bold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                >
                  Create and Activate Voucher
                </button>
              </form>
            </div>

            {/* Voucher list (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Active Voucher list ({coupons.length})</h3>
              
              <div className="border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-850 bg-white dark:bg-slate-950">
                {coupons.map(c => {
                  const isPercentage = c.discountType === 'percentage';

                  return (
                    <div key={c.code} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                          <Ticket className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="text-xs font-black text-slate-850 dark:text-white block font-mono">{c.code}</span>
                          <span className="text-[10px] text-slate-400 font-medium">Expires: {c.expiryDate} • Status: {c.active ? 'Active' : 'Disabled'}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs font-bold">
                        <span className="text-sm font-black text-emerald-500 font-mono">
                          {isPercentage ? `${c.value}% OFF` : `${currencySymbol}${Math.round(c.value * currencyRate)} OFF`}
                        </span>
                        
                        <button
                          onClick={() => onToggleCoupon(c.code)}
                          className={`py-1 px-2.5 rounded text-[10px] font-bold uppercase ${
                            c.active ? 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                          }`}
                        >
                          {c.active ? 'Disable' : 'Enable'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
