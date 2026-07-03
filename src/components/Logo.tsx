import React, { useState } from 'react';
import { Copy, Check, Sparkles, Layout, Grid, RefreshCw } from 'lucide-react';

interface LogoProps {
  variant?: 'main' | 'white' | 'dark' | 'icon';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'main', className = 'h-8' }) => {
  // Brand color scheme:
  // Main: Luxury Emerald & Deep Slate (#10B981, #0F172A)
  // Accent: Platinum Gold & Charcoal

  // Icon SVG Markup:
  const renderIcon = (strokeColor: string, accentColor: string) => (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto inline-block align-middle">
      {/* Outer elegant hexagonal-circle shield */}
      <path
        d="M50 5L85 25V65L50 85L15 65V25L50 5Z"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinejoin="round"
        className="opacity-20"
      />
      {/* Curved luxury letter 'C' combined with node bridge */}
      <path
        d="M72 30C66 22 55 18 45 22C32 27 24 40 25 54C26 68 37 78 51 77C62 76 71 68 74 58"
        stroke={accentColor}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central connected link nodes representing buy direct, no middlemen */}
      <circle cx="50" cy="50" r="6" fill={strokeColor} />
      <line x1="38" y1="50" x2="44" y2="50" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
      <line x1="56" y1="50" x2="62" y2="50" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
      <circle cx="34" cy="50" r="4" fill={accentColor} />
      <circle cx="66" cy="50" r="4" fill={accentColor} />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`${className} flex items-center justify-center`}>
        {renderIcon('#10B981', '#34D399')}
      </div>
    );
  }

  const textColor = variant === 'white' ? 'text-white' : 'text-slate-900 dark:text-white';
  const subColor = variant === 'white' ? 'text-emerald-300' : 'text-emerald-600 dark:text-emerald-400';
  const strokeColor = variant === 'white' ? '#FFFFFF' : '#0F172A';
  const accentColor = '#10B981';

  return (
    <div className={`flex items-center gap-3 font-sans select-none ${className}`}>
      <div className="h-full py-1">
        {variant === 'white' 
          ? renderIcon('#FFFFFF', '#34D399') 
          : renderIcon(strokeColor, accentColor)
        }
      </div>
      <div className="flex flex-col justify-center leading-none">
        <span className={`text-xl font-extrabold tracking-wider ${textColor}`}>
          CONTENZO
        </span>
        <span className={`text-[9px] font-semibold tracking-[0.25em] uppercase ${subColor}`}>
          BUY DIRECT
        </span>
      </div>
    </div>
  );
};

// Logo & Branding interactive viewer for the SaaS play book
export const BrandingKit: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeConcept, setActiveConcept] = useState<number>(0);

  const concepts = [
    {
      id: 0,
      name: "The Connected Guild (Chosen)",
      desc: "An organic hexagon silhouette encapsulating a geometric 'C' and an inline connection link. Embodies precision, decentralized peer-to-peer transaction flows, and elite publisher standards.",
      primaryColor: "#10B981 (Emerald Green)",
      secondaryColor: "#0F172A (Deep Slate)",
      typography: "Space Grotesk & Inter"
    },
    {
      id: 1,
      name: "The Direct Arrow P2P",
      desc: "Minimalist interlocking triangles forming a lightning vector pointing up-right, indicating organic search growth and middleman-free communication channels.",
      primaryColor: "#6366F1 (Indigo Violet)",
      secondaryColor: "#1E1B4B (Midnight Royal)",
      typography: "Outfit & JetBrains Mono"
    },
    {
      id: 2,
      name: "The Monogram Crest",
      desc: "Luxury classic monogram containing a high-end Serif 'C' intertwined with double-rings resembling gold coins, indicating elite press relations, premium media placement, and solid ROI.",
      primaryColor: "#D97706 (Saffron Amber)",
      secondaryColor: "#1C1917 (Stone Gray)",
      typography: "Playfair Display & Inter"
    }
  ];

  const svgCode = `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 5L85 25V65L50 85L15 65V25L50 5Z" stroke="#0F172A" stroke-width="4" stroke-linejoin="round" opacity="0.2"/>
  <path d="M72 30C66 22 55 18 45 22C32 27 24 40 25 54C26 68 37 78 51 77C62 76 71 68 74 58" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="50" cy="50" r="6" fill="#0F172A"/>
  <line x1="38" y1="50" x2="44" y2="50" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/>
  <line x1="56" y1="50" x2="62" y2="50" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/>
  <circle cx="34" cy="50" r="4" fill="#10B981"/>
  <circle cx="66" cy="50" r="4" fill="#10B981"/>
</svg>`;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 mb-2">
            <Sparkles className="h-3.5 w-3.5" /> Core Identity
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
            Contenzo Corporate Brand Architecture
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Buy Direct. No Middlemen. Better Prices. Corporate assets engineered for high-end SaaS presentation.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveConcept((prev) => (prev + 1) % concepts.length)}
            className="flex items-center gap-1.5 px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Rotate Concept
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Concepts Navigation and Detail */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Brand Logo Concepts
          </h3>
          <div className="flex flex-col gap-2">
            {concepts.map((concept) => (
              <button
                key={concept.id}
                onClick={() => setActiveConcept(concept.id)}
                className={`p-4 rounded-xl border text-left transition ${
                  activeConcept === concept.id
                    ? 'border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                    {concept.name}
                  </span>
                  {activeConcept === concept.id && (
                    <span className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                      Chosen Concept
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2">
                  {concept.desc}
                </p>
                <div className="flex items-center gap-3 mt-3 text-[10px] text-slate-400">
                  <span>Palette: {concept.primaryColor.split(' ')[0]}</span>
                  <span>Typography: {concept.typography}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl mt-2 border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Asset Pack Verification
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Our master brand guidelines specify the Chosen Connected Guild logo as our anchor logo. All components, graphics, favicons, and dashboards are synchronized with this visual language.
            </p>
          </div>
        </div>

        {/* Live Vector Previews & Exporter */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            High-Precision Vector Assets
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Concept A: Main Branding */}
            <div className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center min-h-[140px] text-center">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 mb-2 font-mono">1. Main Corporate</span>
              <Logo variant="main" className="h-8" />
            </div>

            {/* Concept B: Light Variant */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center min-h-[140px] text-center">
              <span className="text-[10px] text-slate-500 mb-2 font-mono">2. Dark-Contrast / White</span>
              <Logo variant="white" className="h-8" />
            </div>

            {/* Concept C: Dark Branding */}
            <div className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center min-h-[140px] text-center">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 mb-2 font-mono">3. Dark Theme Logo</span>
              <Logo variant="dark" className="h-8" />
            </div>

            {/* Concept D: Icon App Badge */}
            <div className="bg-emerald-500/10 dark:bg-emerald-500/20 p-4 rounded-xl border border-emerald-500/20 flex flex-col items-center justify-center min-h-[140px] text-center">
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 mb-2 font-mono">4. Icon / Favicon</span>
              <Logo variant="icon" className="h-10 w-10" />
            </div>
          </div>

          {/* SVG Code Export Tool */}
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">
                master_brand_logo.svg (SVG Source)
              </span>
              <button
                onClick={() => copyToClipboard(svgCode, 'svg')}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded transition"
              >
                {copied === 'svg' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Code
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-[11px] text-slate-600 dark:text-slate-400 font-mono max-h-40 leading-relaxed bg-slate-50/50 dark:bg-slate-950">
              {svgCode}
            </pre>
          </div>

          {/* Additional Corporate Assets Copy Board */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">Favicon Asset Array</span>
                <span className="text-[10px] text-slate-400">16x16, 32x32, 180x180 (Apple Touch)</span>
              </div>
              <button
                onClick={() => copyToClipboard('<link rel="icon" type="image/svg+xml" href="/logo.svg" />', 'fav')}
                className="px-2.5 py-1 text-xs bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-medium rounded transition"
              >
                {copied === 'fav' ? 'Copied Link Tag!' : 'Copy Integration Tag'}
              </button>
            </div>

            <div className="p-4 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">Social Sharing (OpenGraph)</span>
                <span className="text-[10px] text-slate-400">1200 x 630 px master share mockup</span>
              </div>
              <button
                onClick={() => copyToClipboard('<meta property="og:image" content="/og-share.png" />', 'og')}
                className="px-2.5 py-1 text-xs bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-medium rounded transition"
              >
                {copied === 'og' ? 'Copied Meta Tag!' : 'Copy Meta Tag'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
