import React, { useState } from 'react';
import { Logo } from './Logo';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Check, 
  Twitter, 
  Linkedin, 
  ShieldCheck, 
  Lock, 
  Globe 
} from 'lucide-react';

interface FooterProps {
  onViewChange: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onViewChange }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          
          {/* Company Brief & Location */}
          <div className="col-span-1 md:col-span-4 space-y-4">
            <div className="cursor-pointer" onClick={() => onViewChange('home')}>
              <Logo variant="white" className="h-8" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              SaaS direct-to-publisher guest post marketplace. Direct communication, clean link neighborhoods, automated do-follow integrity validation.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <a href="mailto:hello@contenzo.co.uk" className="hover:text-white transition">hello@contenzo.co.uk</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <a href="tel:+447716719861" className="hover:text-white transition">+44 7716 719861</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="leading-tight">
                  9 Kings Hall, Oldham, OL8 1DP, United Kingdom
                </span>
              </div>
            </div>
          </div>

          {/* Quick Nav Lists */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Marketplace</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onViewChange('marketplace')} className="hover:text-white transition text-left">
                  Browse Listings
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange('marketplace')} className="hover:text-white transition text-left">
                  High-Traffic Sites
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange('marketplace')} className="hover:text-white transition text-left">
                  UK Publisher Directory
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange('marketplace')} className="hover:text-white transition text-left">
                  Editorial Insertions
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onViewChange('blog')} className="hover:text-white transition text-left">
                  Growth Insights Blog
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange('kb')} className="hover:text-white transition text-left">
                  Publisher Guide
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange('kb')} className="hover:text-white transition text-left">
                  Escrow Wallets FAQ
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange('branding')} className="hover:text-white transition text-left">
                  Media & Identity Kit
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription form */}
          <div className="col-span-1 md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Newsletter & Direct Deals
            </h4>
            <p className="text-sm text-slate-400">
              Subscribe to get exclusive high-DA domain listings and flash coupon codes directly in your inbox.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2 max-w-md">
              <input
                type="email"
                required
                placeholder="Enter corporate email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-850 border border-slate-750 focus:outline-none focus:border-emerald-500 rounded-lg px-3 py-2 text-sm w-full text-white placeholder-slate-500"
              />
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white p-2 rounded-lg flex items-center justify-center transition flex-shrink-0"
              >
                {subscribed ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 animate-pulse">
                <span>✓ Subscription verified! Welcome to the loop.</span>
              </p>
            )}

            {/* Social handles */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-slate-300 hover:text-white">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-slate-300 hover:text-white">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-slate-300 hover:text-white">
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Lower Banner & Compliance */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <p>© 2026 Contenzo Digital Ltd. Company No. 1493028. All Rights Reserved.</p>
            <p className="mt-1 text-[10px] text-slate-600">Buy Direct. No Middlemen. Better Prices. Trade safely with Contenzo Escrow Protection.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> PCI DSS Compliant</span>
            <span className="flex items-center gap-1"><Lock className="h-3.5 w-3.5 text-emerald-400" /> SSL Encrypted</span>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
