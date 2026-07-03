import React, { useState } from 'react';
import { Logo } from './Logo';
import { 
  ShoppingCart, 
  Wallet, 
  Bell, 
  Globe, 
  User as UserIcon, 
  Menu, 
  X, 
  Search, 
  Coins, 
  BookOpen, 
  HelpCircle, 
  SlidersHorizontal,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Settings,
  Heart,
  MessageSquare
} from 'lucide-react';
import { User, Listing } from '../types';

interface NavbarProps {
  user: User;
  onRoleChange: (role: 'buyer' | 'seller' | 'admin') => void;
  cart: Listing[];
  onViewChange: (view: string) => void;
  activeView: string;
  language: string;
  onLanguageChange: (lang: string) => void;
  currency: string;
  onCurrencyChange: (curr: string) => void;
  notifications: { id: string; text: string; time: string; read: boolean }[];
  onMarkNotificationsAsRead: () => void;
  onOpenCart: () => void;
  wishlistCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  onRoleChange,
  cart,
  onViewChange,
  activeView,
  language,
  onLanguageChange,
  currency,
  onCurrencyChange,
  notifications,
  onMarkNotificationsAsRead,
  onOpenCart,
  wishlistCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currDropdownOpen, setCurrDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const getCurrencySymbol = (curr: string) => {
    switch (curr) {
      case 'GBP': return '£';
      case 'EUR': return '€';
      default: return '$';
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'seller': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  const languages = ['English', 'German', 'French', 'Spanish'];
  const currencies = ['GBP', 'USD', 'EUR'];

  const handleNavClick = (view: string) => {
    onViewChange(view);
    setMobileMenuOpen(false);
  };

  const handleRoleSelect = (role: 'buyer' | 'seller' | 'admin') => {
    onRoleChange(role);
    setRoleDropdownOpen(false);
    // Direct user to their dashboard after role change
    onViewChange('dashboard');
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick('home')}>
            <Logo variant="main" className="h-8" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeView === 'home'
                  ? 'text-indigo-400 bg-white/5 border border-white/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('marketplace')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeView === 'marketplace'
                  ? 'text-indigo-400 bg-white/5 border border-white/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Browse Websites
            </button>
            <button
              onClick={() => handleNavClick('dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'dashboard'
                  ? 'text-indigo-400 bg-white/5 border border-white/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'blog'
                  ? 'text-indigo-400 bg-white/5 border border-white/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen className="h-4 w-4" /> Insights
            </button>
            <button
              onClick={() => handleNavClick('kb')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'kb'
                  ? 'text-indigo-400 bg-white/5 border border-white/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <HelpCircle className="h-4 w-4" /> Knowledge Base
            </button>
            <button
              onClick={() => handleNavClick('branding')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'branding'
                  ? 'text-indigo-400 bg-white/5 border border-white/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" /> Identity Kit
            </button>
          </nav>

          {/* Action Icons and Profile Area */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Dynamic Role Switcher (Crucial for SaaS showcase) */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className={`px-3 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition hover:shadow-sm cursor-pointer ${getRoleBadgeColor(user.role)}`}
              >
                <span>{user.role} Portal</span>
                <ChevronDown className="h-3 w-3" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-zinc-950 border border-white/10 shadow-xl py-1 z-50">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-gray-500 uppercase tracking-widest border-b border-white/5 mb-1">
                    Toggle Actor Persona
                  </div>
                  <button
                    onClick={() => handleRoleSelect('buyer')}
                    className={`w-full px-4 py-2 text-left text-xs font-medium hover:bg-white/5 flex items-center gap-2 cursor-pointer ${user.role === 'buyer' ? 'text-indigo-400' : 'text-gray-300'}`}
                  >
                    <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                    Buyer Perspective
                  </button>
                  <button
                    onClick={() => handleRoleSelect('seller')}
                    className={`w-full px-4 py-2 text-left text-xs font-medium hover:bg-white/5 flex items-center gap-2 cursor-pointer ${user.role === 'seller' ? 'text-amber-500' : 'text-gray-300'}`}
                  >
                    <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                    Seller Perspective
                  </button>
                  <button
                    onClick={() => handleRoleSelect('admin')}
                    className={`w-full px-4 py-2 text-left text-xs font-medium hover:bg-white/5 flex items-center gap-2 cursor-pointer ${user.role === 'admin' ? 'text-rose-500' : 'text-gray-300'}`}
                  >
                    <span className="h-2 w-2 rounded-full bg-rose-500"></span>
                    Administrator Portal
                  </button>
                </div>
              )}
            </div>

            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setCurrDropdownOpen(!currDropdownOpen)}
                className="text-gray-400 hover:text-white flex items-center gap-1 text-sm font-semibold py-1.5 px-2 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                <span>{getCurrencySymbol(currency)} {currency}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {currDropdownOpen && (
                <div className="absolute right-0 mt-2 w-24 rounded-xl bg-zinc-950 border border-white/10 shadow-lg py-1 z-50">
                  {currencies.map(curr => (
                    <button
                      key={curr}
                      onClick={() => {
                        onCurrencyChange(curr);
                        setCurrDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-1.5 text-center text-xs font-medium hover:bg-white/5 cursor-pointer ${currency === curr ? 'text-indigo-400' : 'text-gray-300'}`}
                    >
                      {getCurrencySymbol(curr)} {curr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="text-gray-400 hover:text-white flex items-center gap-1 text-sm font-medium py-1.5 px-2 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                <Globe className="h-4 w-4" />
                <span className="text-xs font-semibold">{language.slice(0,3).toUpperCase()}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-xl bg-zinc-950 border border-white/10 shadow-lg py-1 z-50">
                  {languages.map(lang => (
                    <button
                      key={lang}
                      onClick={() => {
                        onLanguageChange(lang);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-1.5 text-left text-xs font-medium hover:bg-white/5 cursor-pointer ${language === lang ? 'text-indigo-400' : 'text-gray-300'}`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Center */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifDropdownOpen(!notifDropdownOpen);
                  if (!notifDropdownOpen) onMarkNotificationsAsRead();
                }}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl relative transition cursor-pointer"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>
              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-zinc-950 border border-white/10 shadow-2xl py-2 z-50">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 mb-1">
                    <span className="text-xs font-bold text-white">Active Alerts</span>
                    <span className="text-[10px] font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">Live Feed</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-6 text-center text-xs text-gray-500">
                        No active system alerts.
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="px-4 py-3 border-b border-white/5 hover:bg-white/5 transition text-left">
                          <p className="text-xs text-gray-300 font-medium">
                            {notif.text}
                          </p>
                          <span className="text-[9px] text-gray-500 mt-1 block">
                            {notif.time}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Wallet Quick Display */}
            <button 
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-white/10 transition text-gray-300 cursor-pointer"
            >
              <Wallet className="h-4 w-4 text-indigo-400" />
              <span>{getCurrencySymbol(currency)}{user.walletBalance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl relative transition shadow-sm cursor-pointer"
            >
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-[#050505] text-white text-[10px] font-bold flex items-center justify-center border border-indigo-500">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onOpenCart}
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-3.5 w-3.5 rounded-full bg-emerald-500 text-white text-[8px] font-bold flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-4 pb-6 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Acting Role</span>
              <select
                value={user.role}
                onChange={(e) => handleRoleSelect(e.target.value as any)}
                className="bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold p-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
              >
                <option value="buyer">Buyer Portal</option>
                <option value="seller">Seller Portal</option>
                <option value="admin">Admin Portal</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-sans">Currency</span>
              <select
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value)}
                className="bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold p-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
              >
                <option value="GBP">£ GBP</option>
                <option value="USD">$ USD</option>
                <option value="EUR">€ EUR</option>
              </select>
            </div>
          </div>

          <nav className="flex flex-col gap-1.5">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition ${activeView === 'home' ? 'text-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Home Page
            </button>
            <button
              onClick={() => handleNavClick('marketplace')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition ${activeView === 'marketplace' ? 'text-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Browse Listings
            </button>
            <button
              onClick={() => handleNavClick('dashboard')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition ${activeView === 'dashboard' ? 'text-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Portal Dashboard
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition ${activeView === 'blog' ? 'text-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Insights & Strategy
            </button>
            <button
              onClick={() => handleNavClick('kb')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition ${activeView === 'kb' ? 'text-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Knowledge Center
            </button>
            <button
              onClick={() => handleNavClick('branding')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition ${activeView === 'branding' ? 'text-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Corporate Identity Kit
            </button>
          </nav>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Escrow Cash:</span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-white">
              {getCurrencySymbol(currency)}{user.walletBalance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
            </span>
          </div>
        </div>
      )}
    </header>
  );
};
