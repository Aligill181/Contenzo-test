import React, { useState } from 'react';
import { SearchFilters } from '../components/SearchFilters';
import { ListingCard } from '../components/ListingCard';
import { Listing, Order, WalletTransaction } from '../types';
import { 
  X, 
  ShoppingCart, 
  ShieldCheck, 
  Check, 
  Trash2, 
  Coins, 
  Plus, 
  CreditCard,
  Ticket,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { INITIAL_COUPONS } from '../data';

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

interface MarketplaceViewProps {
  listings: Listing[];
  cart: Listing[];
  onAddToCart: (listing: Listing) => void;
  onRemoveFromCart: (listingId: string) => void;
  onClearCart: () => void;
  onPlaceOrders: (ordersData: {
    listingId: string;
    anchorText: string;
    targetUrl: string;
    requirements: string;
    price: number;
  }[], appliedCoupon?: string, discountValue?: number) => void;
  userBalance: number;
  onAddTransaction: (tx: WalletTransaction) => void;
  currencySymbol: string;
  currencyRate: number;
  wishlist: Listing[];
  onToggleWishlist: (listing: Listing) => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  listings,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onPlaceOrders,
  userBalance,
  onAddTransaction,
  currencySymbol,
  currencyRate,
  wishlist,
  onToggleWishlist,
}) => {
  // Filters State
  const [filters, setFilters] = useState<FiltersState>({
    searchQuery: '',
    minTraffic: 5000,
    maxPrice: 1000,
    minDa: 0,
    minDr: 0,
    maxSpam: 30,
    country: '',
    language: '',
    category: '',
    linkType: '',
    casino: false,
    crypto: false,
    cbd: false,
    betting: false,
    adult: false,
  });

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'payment' | 'completed'>('cart');
  
  // Checkout Form Details
  const [anchorTexts, setAnchorTexts] = useState<Record<string, string>>({});
  const [targetUrls, setTargetUrls] = useState<Record<string, string>>({});
  const [requirements, setRequirements] = useState<Record<string, string>>({});

  // Promo Code State
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; type: 'percentage' | 'fixed'; value: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Payment Setup State
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'card'>('wallet');

  // Multi-site parameters
  const availableCategories = Array.from(new Set(listings.flatMap(l => l.categories)));
  const availableCountries = Array.from(new Set(listings.map(l => l.country)));
  const availableLanguages = Array.from(new Set(listings.map(l => l.language)));

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      minTraffic: 5000,
      maxPrice: 1000,
      minDa: 0,
      minDr: 0,
      maxSpam: 30,
      country: '',
      language: '',
      category: '',
      linkType: '',
      casino: false,
      crypto: false,
      cbd: false,
      betting: false,
      adult: false,
    });
  };

  // Filter Catalog Logic
  const filteredListings = listings.filter(item => {
    if (!item.approved) return false;
    
    // Keyword match
    if (filters.searchQuery.trim() && !item.domain.toLowerCase().includes(filters.searchQuery.toLowerCase())) {
      return false;
    }
    // Categories match
    if (filters.category && !item.categories.includes(filters.category)) {
      return false;
    }
    // Country & Lang match
    if (filters.country && item.country !== filters.country) {
      return false;
    }
    if (filters.language && item.language !== filters.language) {
      return false;
    }
    // Link type match
    if (filters.linkType && item.linkType !== filters.linkType) {
      return false;
    }
    // Authority metric bounds
    if (filters.minDa && item.da < filters.minDa) return false;
    if (filters.minDr && item.dr < filters.minDr) return false;
    if (filters.maxSpam && item.spamScore > filters.maxSpam) return false;
    
    // Traffic / Price bounds
    if (item.traffic < filters.minTraffic) return false;
    if (item.price > filters.maxPrice) return false;

    // Niche allowances checks
    if (filters.casino && !item.acceptsCasino) return false;
    if (filters.crypto && !item.acceptsCrypto) return false;
    if (filters.cbd && !item.acceptsCbd) return false;
    if (filters.betting && !item.acceptsBetting) return false;
    if (filters.adult && !item.acceptsAdult) return false;

    return true;
  });

  // Financial Calculations
  const rawSubtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const subtotal = Math.round(rawSubtotal * currencyRate);
  
  let discountAmount = 0;
  if (appliedDiscount) {
    if (appliedDiscount.type === 'percentage') {
      discountAmount = Math.round(subtotal * (appliedDiscount.value / 100));
    } else {
      discountAmount = Math.round(appliedDiscount.value * currencyRate);
    }
  }

  const taxRate = 0.20; // UK Standard 20% VAT
  const vatAmount = Math.round((subtotal - discountAmount) * taxRate);
  const grandTotal = (subtotal - discountAmount) + vatAmount;

  // Wallet verification
  const sufficientFunds = (userBalance * currencyRate) >= grandTotal;

  // Coupon apply
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    
    const coupon = INITIAL_COUPONS.find(c => c.code === code && c.active);
    if (coupon) {
      setAppliedDiscount({
        code: coupon.code,
        type: coupon.discountType,
        value: coupon.value
      });
      setCouponCode('');
    } else {
      setCouponError('Invalid or expired coupon code.');
    }
  };

  // Instant Buy triggers
  const handleInstantBuy = (listing: Listing) => {
    onAddToCart(listing);
    setCartDrawerOpen(true);
    setCheckoutStep('details');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verify all checkout specifications are filled
    const missing = cart.some(item => !anchorTexts[item.id]?.trim() || !targetUrls[item.id]?.trim());
    if (missing) {
      alert("Please provide anchor text and target URL for all ordered websites.");
      return;
    }

    setCheckoutStep('payment');
  };

  const handleCompleteOrder = () => {
    if (paymentMethod === 'wallet' && !sufficientFunds) {
      alert("Insufficient wallet balance. Please select credit card or add cash.");
      return;
    }

    // Prepare orders details
    const orderPayload = cart.map(item => ({
      listingId: item.id,
      anchorText: anchorTexts[item.id],
      targetUrl: targetUrls[item.id],
      requirements: requirements[item.id] || '',
      price: item.price
    }));

    // Trigger parent hook
    onPlaceOrders(orderPayload, appliedDiscount?.code, appliedDiscount?.value);

    setCheckoutStep('completed');
    setTimeout(() => {
      onClearCart();
      setCartDrawerOpen(false);
      setCheckoutStep('cart');
      setAppliedDiscount(null);
      setAnchorTexts({});
      setTargetUrls({});
      setRequirements({});
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Database Directory</span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
            Browse and Book Direct Backlink Placements
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Apply authority score metrics (DR/DA), traffic baselines, and niche allowances to discover perfect guest blog matches.
          </p>
        </div>
        
        {cart.length > 0 && (
          <button
            onClick={() => {
              setCartDrawerOpen(true);
              setCheckoutStep('cart');
            }}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl transition shadow-md"
          >
            <ShoppingCart className="h-4.5 w-4.5 animate-bounce" /> Open checkout drawer ({cart.length})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Filters Column (4 cols) */}
        <div className="lg:col-span-4">
          <SearchFilters
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
            availableCategories={availableCategories}
            availableCountries={availableCountries}
            availableLanguages={availableLanguages}
            totalResults={filteredListings.length}
          />
        </div>

        {/* Directory grid (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {filteredListings.length === 0 ? (
            <div className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-16 text-center space-y-4">
              <span className="text-4xl">🔍</span>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No Websites match those parameters.</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">Try lowering the minimum Domain Rating or removing accepted niche filters to broaden your search results.</p>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-xs font-bold rounded-lg transition"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredListings.map(listing => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  currencySymbol={currencySymbol}
                  currencyRate={currencyRate}
                  onAddToCart={onAddToCart}
                  isInCart={cart.some(c => c.id === listing.id)}
                  onInstantBuy={handleInstantBuy}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlist.some(w => w.id === listing.id)}
                />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Slideout Checkout Drawer Backdrop */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 bg-slate-950/60 z-50 backdrop-blur-xs flex justify-end">
          
          {/* Drawer container */}
          <div className="w-full max-w-xl bg-white dark:bg-slate-950 h-full shadow-2xl flex flex-col overflow-hidden animate-slide-in relative border-l border-slate-200 dark:border-slate-850">
            
            {/* Header */}
            <div className="p-5 border-b border-slate-150 dark:border-slate-850 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/10">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-emerald-500 animate-pulse" />
                <span className="text-sm font-extrabold uppercase tracking-wider text-slate-800 dark:text-white">
                  Contenzo Checkout Desk
                </span>
              </div>
              <button 
                onClick={() => setCartDrawerOpen(false)}
                className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg text-slate-400 hover:text-slate-700 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Step Timeline Indicator */}
            {checkoutStep !== 'completed' && (
              <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-850 bg-slate-50/20 grid grid-cols-3 text-center text-[10px] font-bold text-slate-400">
                <span className={`${checkoutStep === 'cart' ? 'text-emerald-500' : 'text-slate-400'}`}>1. Cart Items</span>
                <span className={`${checkoutStep === 'details' ? 'text-emerald-500' : 'text-slate-400'}`}>2. Anchors & URLs</span>
                <span className={`${checkoutStep === 'payment' ? 'text-emerald-500' : 'text-slate-400'}`}>3. Checkout Pay</span>
              </div>
            )}

            {/* Main drawer content panel */}
            <div className="flex-grow overflow-y-auto p-6">
              
              {/* Step 1: Cart list */}
              {checkoutStep === 'cart' && (
                <div className="space-y-6">
                  {cart.length === 0 ? (
                    <div className="text-center py-12 space-y-3">
                      <ShoppingCart className="h-10 w-10 text-slate-300 mx-auto" />
                      <span className="text-xs font-bold text-slate-400 block">Your shopping cart is empty.</span>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Basket Items</span>
                        <div className="divide-y divide-slate-100 dark:divide-slate-850 border border-slate-150 dark:border-slate-850 rounded-xl overflow-hidden bg-slate-50/30">
                          {cart.map(item => (
                            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition">
                              <div className="flex items-center gap-2.5">
                                <span className="text-lg">{item.logo}</span>
                                <div>
                                  <span className="text-xs font-extrabold text-slate-850 dark:text-white block font-mono lowercase">{item.domain}</span>
                                  <span className="text-[10px] text-slate-400">DA {item.da} • DR {item.dr} • Turnaround: {item.turnaroundTime}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-extrabold font-mono text-slate-850 dark:text-white">
                                  {currencySymbol}{Math.round(item.price * currencyRate)}
                                </span>
                                <button
                                  onClick={() => onRemoveFromCart(item.id)}
                                  className="p-1 text-slate-400 hover:text-rose-500 transition"
                                >
                                  <Trash2 className="h-4.5 w-4.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Promo Code inputs */}
                      <form onSubmit={handleApplyCoupon} className="space-y-2.5">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Apply Promotional Coupon</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. WELCOME20"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 uppercase flex-grow"
                          />
                          <button
                            type="submit"
                            className="bg-slate-950 text-white font-bold text-xs uppercase px-4 py-2 rounded-lg hover:bg-slate-850 transition cursor-pointer flex items-center gap-1.5"
                          >
                            <Ticket className="h-4 w-4" /> Apply
                          </button>
                        </div>
                        {couponError && <p className="text-[10px] text-rose-500 font-bold">{couponError}</p>}
                        {appliedDiscount && (
                          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-semibold flex items-center justify-between">
                            <span>✓ Code Applied: {appliedDiscount.code} ({appliedDiscount.type === 'percentage' ? `${appliedDiscount.value}% Off` : `${currencySymbol}${Math.round(appliedDiscount.value * currencyRate)} Off`})</span>
                            <button type="button" onClick={() => setAppliedDiscount(null)} className="hover:text-rose-500">✕</button>
                          </div>
                        )}
                      </form>

                      {/* Financial breakdown board */}
                      <div className="border-t border-slate-100 dark:border-slate-850 pt-4 space-y-2.5 text-xs text-slate-500">
                        <div className="flex justify-between">
                          <span>Subtotal Placements:</span>
                          <span className="font-bold text-slate-700 dark:text-slate-350 font-mono">{currencySymbol}{subtotal}</span>
                        </div>
                        {appliedDiscount && (
                          <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                            <span>Promo Discount:</span>
                            <span className="font-bold font-mono">-{currencySymbol}{discountAmount}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>UK Standard VAT (20%):</span>
                          <span className="font-bold text-slate-700 dark:text-slate-350 font-mono">{currencySymbol}{vatAmount}</span>
                        </div>
                        <div className="border-t border-slate-150 dark:border-slate-850 pt-2 flex justify-between text-sm font-extrabold text-slate-850 dark:text-white">
                          <span>Grand Total Due:</span>
                          <span className="font-mono text-emerald-500">{currencySymbol}{grandTotal}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setCheckoutStep('details')}
                        className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Set Anchors & URLs <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Step 2: Target guidelines configure */}
              {checkoutStep === 'details' && (
                <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                  <div className="flex items-start gap-2.5 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="h-5 w-5 flex-shrink-0" />
                    <p className="text-[11px] leading-relaxed">Configure target configurations for your backlinks. Please ensure both landing url and anchor keywords align with publisher categories.</p>
                  </div>

                  <div className="space-y-5">
                    {cart.map(item => (
                      <div key={item.id} className="p-4 border border-slate-250 dark:border-slate-800 bg-slate-50/20 rounded-xl space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{item.logo}</span>
                          <span className="text-xs font-bold text-slate-800 dark:text-white font-mono lowercase">{item.domain} specifications</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Anchor keywords</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. cloud computing platform"
                              value={anchorTexts[item.id] || ''}
                              onChange={(e) => setAnchorTexts({ ...anchorTexts, [item.id]: e.target.value })}
                              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Target Landing URL</label>
                            <input
                              type="url"
                              required
                              placeholder="e.g. https://yoursite.com/saas"
                              value={targetUrls[item.id] || ''}
                              onChange={(e) => setTargetUrls({ ...targetUrls, [item.id]: e.target.value })}
                              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500 font-mono text-slate-850 dark:text-slate-200"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Context Requirements / Instructions</label>
                          <input
                            type="text"
                            placeholder="e.g. Integrate contextually into the AI section with informative tone."
                            value={requirements[item.id] || ''}
                            onChange={(e) => setRequirements({ ...requirements, [item.id]: e.target.value })}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 border-t border-slate-100 dark:border-slate-850 pt-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="w-1/3 py-3 border border-slate-350 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold uppercase rounded-xl transition"
                    >
                      Back to Cart
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      Proceed to Pay <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Payment select & submit */}
              {checkoutStep === 'payment' && (
                <div className="space-y-6">
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-900 rounded-xl p-4 space-y-2 text-xs text-slate-500">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Checkout Summary</span>
                    <div className="flex justify-between text-slate-700 dark:text-slate-350 font-semibold">
                      <span>Total Placements ({cart.length} sites):</span>
                      <span className="font-mono">{currencySymbol}{grandTotal} (Inc. VAT)</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Choose Payment Method</span>
                    
                    {/* Wallet option */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('wallet')}
                      className={`w-full p-4 rounded-xl border text-left flex items-start gap-3 transition ${
                        paymentMethod === 'wallet'
                          ? 'border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 hover:bg-slate-50'
                      }`}
                    >
                      <Coins className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-xs font-bold block">Contenzo Escrow Wallet Account</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Your balance: {currencySymbol}{(userBalance * currencyRate).toFixed(2)}</span>
                        {!sufficientFunds && (
                          <span className="text-[9px] text-rose-500 font-bold block mt-1">⚠️ Insufficient cash. Please select credit card or add cash.</span>
                        )}
                      </div>
                    </button>

                    {/* Credit Card option */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`w-full p-4 rounded-xl border text-left flex items-start gap-3 transition ${
                        paymentMethod === 'card'
                          ? 'border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 hover:bg-slate-50'
                      }`}
                    >
                      <CreditCard className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-xs font-bold block">Credit Card (Instant Verify)</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Supports Visa, MasterCard, Amex, Apple Pay</span>
                      </div>
                    </button>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-3 bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-150 dark:border-slate-900">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Credit Card specifications</span>
                      <input
                        type="text"
                        placeholder="Cardholder Name"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                      />
                      <input
                        type="text"
                        placeholder="Card Number: 4111 2222 3333 4444"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                        />
                        <input
                          type="password"
                          maxLength={3}
                          placeholder="CVC"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 border-t border-slate-100 dark:border-slate-850 pt-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('details')}
                      className="w-1/3 py-3 border border-slate-350 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold uppercase rounded-xl transition"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleCompleteOrder}
                      disabled={paymentMethod === 'wallet' && !sufficientFunds}
                      className="w-2/3 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md cursor-pointer text-center"
                    >
                      Verify and Complete Order
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Finished completed */}
              {checkoutStep === 'completed' && (
                <div className="text-center py-16 space-y-4">
                  <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-500 mx-auto animate-bounce">
                    <Check className="h-8 w-8 stroke-[3]" />
                  </div>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white">Placements Booked Successfully!</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Thank you! Your guest post order campaigns have been registered. Escrow wallet balances have been secured and publishers have been notified.
                  </p>
                  <p className="text-[11px] text-slate-400">Loading your Buyer order board shortly...</p>
                </div>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
