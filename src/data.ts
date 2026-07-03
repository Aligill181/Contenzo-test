import { Listing, BlogArticle, KBArticle, Coupon } from './types';

export const INITIAL_WEBSITES: Listing[] = [
  {
    id: 'web-1',
    domain: 'techradar.co.uk',
    logo: '💻',
    title: 'TechRadar UK - Premier Technology Insights',
    description: 'Leading European technology publication featuring deep-dive product evaluations, consumer electronics news, and enterprise software trends. Ideal for high-authority SaaS, AI, and consumer tech backlinks.',
    screenshot: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    traffic: 1250000,
    trafficHistory: [
      { name: 'Jan', traffic: 1100000 },
      { name: 'Feb', traffic: 1150000 },
      { name: 'Mar', traffic: 1200000 },
      { name: 'Apr', traffic: 1180000 },
      { name: 'May', traffic: 1230000 },
      { name: 'Jun', traffic: 1250000 },
    ],
    da: 89,
    dr: 87,
    tf: 54,
    cf: 61,
    spamScore: 1,
    price: 249,
    categories: ['Technology', 'SaaS', 'AI', 'Gadgets'],
    country: 'United Kingdom',
    language: 'English',
    sellerId: 'sel-1',
    sellerName: 'Global Outreach Group',
    sellerRating: 4.9,
    verified: true,
    acceptsCasino: false,
    acceptsCrypto: true,
    acceptsCbd: true,
    acceptsBetting: false,
    acceptsAdult: false,
    turnaroundTime: '2 Days',
    linkType: 'DoFollow',
    homepageLink: false,
    approved: true,
    createdAt: '2026-01-15'
  },
  {
    id: 'web-2',
    domain: 'financejournal.com',
    logo: '📈',
    title: 'The Finance Journal - Global Economic Pulse',
    description: 'Premium investment and wealth management publication delivering analytical reports, fintech innovations, stock market commentary, and cryptocurrency updates to institutional and retail investors.',
    screenshot: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80',
    traffic: 850000,
    trafficHistory: [
      { name: 'Jan', traffic: 790000 },
      { name: 'Feb', traffic: 810000 },
      { name: 'Mar', traffic: 820000 },
      { name: 'Apr', traffic: 830000 },
      { name: 'May', traffic: 840000 },
      { name: 'Jun', traffic: 850000 },
    ],
    da: 76,
    dr: 78,
    tf: 41,
    cf: 48,
    spamScore: 2,
    price: 189,
    categories: ['Finance', 'Business', 'Crypto', 'Fintech'],
    country: 'United States',
    language: 'English',
    sellerId: 'sel-2',
    sellerName: 'Apex Linkers',
    sellerRating: 4.8,
    verified: true,
    acceptsCasino: true,
    acceptsCrypto: true,
    acceptsCbd: false,
    acceptsBetting: true,
    acceptsAdult: false,
    turnaroundTime: '3 Days',
    linkType: 'DoFollow',
    homepageLink: true,
    approved: true,
    createdAt: '2026-02-10'
  },
  {
    id: 'web-3',
    domain: 'healthliving.de',
    logo: '🌿',
    title: 'Health Living DE - Ganzheitliche Gesundheit',
    description: 'Top-tier German wellness, organic nutrition, and mindfulness magazine focused on active lifestyle, medicine, and wellness practices. Offers translation and localization service for English-authored links.',
    screenshot: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
    traffic: 340000,
    trafficHistory: [
      { name: 'Jan', traffic: 310000 },
      { name: 'Feb', traffic: 320000 },
      { name: 'Mar', traffic: 315000 },
      { name: 'Apr', traffic: 330000 },
      { name: 'May', traffic: 335000 },
      { name: 'Jun', traffic: 340000 },
    ],
    da: 65,
    dr: 62,
    tf: 32,
    cf: 39,
    spamScore: 1,
    price: 135,
    categories: ['Health', 'Lifestyle', 'Fitness', 'Medicine'],
    country: 'Germany',
    language: 'German',
    sellerId: 'sel-3',
    sellerName: 'Euro PR Specialist',
    sellerRating: 4.7,
    verified: true,
    acceptsCasino: false,
    acceptsCrypto: false,
    acceptsCbd: true,
    acceptsBetting: false,
    acceptsAdult: false,
    turnaroundTime: '4 Days',
    linkType: 'DoFollow',
    homepageLink: false,
    approved: true,
    createdAt: '2026-02-28'
  },
  {
    id: 'web-4',
    domain: 'coindispatch.io',
    logo: '🪙',
    title: 'CoinDispatch - Decentralized Finance and Blockchain',
    description: 'Niche cryptocurrency and Web3 news portal delivering real-time exchange analysis, smart contract development tutorials, DeFi innovations, and token launch overviews. High-indexing for crypto-related organic searches.',
    screenshot: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=600&q=80',
    traffic: 210000,
    trafficHistory: [
      { name: 'Jan', traffic: 180000 },
      { name: 'Feb', traffic: 195000 },
      { name: 'Mar', traffic: 200000 },
      { name: 'Apr', traffic: 198000 },
      { name: 'May', traffic: 205000 },
      { name: 'Jun', traffic: 210000 },
    ],
    da: 58,
    dr: 55,
    tf: 29,
    cf: 35,
    spamScore: 4,
    price: 99,
    categories: ['Crypto', 'Technology', 'SaaS'],
    country: 'United States',
    language: 'English',
    sellerId: 'sel-2',
    sellerName: 'Apex Linkers',
    sellerRating: 4.8,
    verified: false,
    acceptsCasino: true,
    acceptsCrypto: true,
    acceptsCbd: true,
    acceptsBetting: true,
    acceptsAdult: false,
    turnaroundTime: '24 Hours',
    linkType: 'DoFollow',
    homepageLink: false,
    approved: true,
    createdAt: '2026-03-05'
  },
  {
    id: 'web-5',
    domain: 'londonlifestyle.com',
    logo: '🇬🇧',
    title: 'London Lifestyle Magazine - Cultured Living',
    description: 'Elegant high-society lifestyle magazine covering metropolitan culture, Michelin fine dining, design, architectural developments, fashion weeks, and luxury travel in the capital of UK and globally.',
    screenshot: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80',
    traffic: 450000,
    trafficHistory: [
      { name: 'Jan', traffic: 400000 },
      { name: 'Feb', traffic: 420000 },
      { name: 'Mar', traffic: 430000 },
      { name: 'Apr', traffic: 440000 },
      { name: 'May', traffic: 445000 },
      { name: 'Jun', traffic: 450000 },
    ],
    da: 71,
    dr: 69,
    tf: 38,
    cf: 42,
    spamScore: 1,
    price: 159,
    categories: ['Lifestyle', 'Travel', 'Food', 'Design'],
    country: 'United Kingdom',
    language: 'English',
    sellerId: 'sel-1',
    sellerName: 'Global Outreach Group',
    sellerRating: 4.9,
    verified: true,
    acceptsCasino: false,
    acceptsCrypto: false,
    acceptsCbd: true,
    acceptsBetting: false,
    acceptsAdult: false,
    turnaroundTime: '3 Days',
    linkType: 'DoFollow',
    homepageLink: false,
    approved: true,
    createdAt: '2026-03-22'
  },
  {
    id: 'web-6',
    domain: 'voyages-magazine.fr',
    logo: '🗼',
    title: 'Voyages Magazine - Rêves d\'Aventures',
    description: 'Renowned French-language travel publication detailing global destination guides, travel hacks, sustainable tourism, hotel features, and flight hacks. Highly indexed for European holiday and luxury resort queries.',
    screenshot: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    traffic: 280000,
    trafficHistory: [
      { name: 'Jan', traffic: 250000 },
      { name: 'Feb', traffic: 260000 },
      { name: 'Mar', traffic: 270000 },
      { name: 'Apr', traffic: 265000 },
      { name: 'May', traffic: 275000 },
      { name: 'Jun', traffic: 280000 },
    ],
    da: 62,
    dr: 60,
    tf: 30,
    cf: 34,
    spamScore: 2,
    price: 120,
    categories: ['Travel', 'Lifestyle', 'Food'],
    country: 'France',
    language: 'French',
    sellerId: 'sel-3',
    sellerName: 'Euro PR Specialist',
    sellerRating: 4.7,
    verified: true,
    acceptsCasino: false,
    acceptsCrypto: false,
    acceptsCbd: false,
    acceptsBetting: false,
    acceptsAdult: false,
    turnaroundTime: '2 Days',
    linkType: 'DoFollow',
    homepageLink: false,
    approved: true,
    createdAt: '2026-04-12'
  },
  {
    id: 'web-7',
    domain: 'bettingbeat.com',
    logo: '🎲',
    title: 'BettingBeat - Sports Betting and iGaming News',
    description: 'Premier sports betting commentary, odds comparison, casino strategy, and general iGaming regulatory updates. Extremely rare, high-authority backlink opportunities for casino, betting, and poker platforms.',
    screenshot: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=600&q=80',
    traffic: 310000,
    trafficHistory: [
      { name: 'Jan', traffic: 290000 },
      { name: 'Feb', traffic: 295000 },
      { name: 'Mar', traffic: 300000 },
      { name: 'Apr', traffic: 305000 },
      { name: 'May', traffic: 308000 },
      { name: 'Jun', traffic: 310000 },
    ],
    da: 54,
    dr: 52,
    tf: 25,
    cf: 30,
    spamScore: 5,
    price: 299,
    categories: ['Gambling', 'Sports', 'Betting', 'Casino'],
    country: 'United Kingdom',
    language: 'English',
    sellerId: 'sel-4',
    sellerName: 'Vegas Media Hub',
    sellerRating: 4.6,
    verified: false,
    acceptsCasino: true,
    acceptsCrypto: true,
    acceptsCbd: true,
    acceptsBetting: true,
    acceptsAdult: false,
    turnaroundTime: '2 Days',
    linkType: 'Sponsored',
    homepageLink: false,
    approved: true,
    createdAt: '2026-04-29'
  },
  {
    id: 'web-8',
    domain: 'adultsensations.com',
    logo: '🔞',
    title: 'Adult Sensations - High-End Wellness & Relationships',
    description: 'Niche lifestyle and premium relationship wellness publication providing research-driven adult wellness, sensual health, and dating industry commentary. Clean editorial profile, low spam score.',
    screenshot: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    traffic: 410000,
    trafficHistory: [
      { name: 'Jan', traffic: 380000 },
      { name: 'Feb', traffic: 390000 },
      { name: 'Mar', traffic: 395000 },
      { name: 'Apr', traffic: 400000 },
      { name: 'May', traffic: 405000 },
      { name: 'Jun', traffic: 410000 },
    ],
    da: 48,
    dr: 46,
    tf: 22,
    cf: 26,
    spamScore: 7,
    price: 349,
    categories: ['Adult', 'Lifestyle', 'Health'],
    country: 'United States',
    language: 'English',
    sellerId: 'sel-4',
    sellerName: 'Vegas Media Hub',
    sellerRating: 4.6,
    verified: false,
    acceptsCasino: false,
    acceptsCrypto: false,
    acceptsCbd: false,
    acceptsBetting: false,
    acceptsAdult: true,
    turnaroundTime: '5 Days',
    linkType: 'DoFollow',
    homepageLink: false,
    approved: true,
    createdAt: '2026-05-01'
  }
];

export const INITIAL_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    title: 'The Ultimate Guide to Guest Posting in 2026: Link Building Strategies',
    slug: 'guide-to-guest-posting-2026',
    summary: 'Discover the latest white-hat link building techniques, algorithmic ranking metrics, and outreach processes that generate scalable organic SEO search growth in 2026.',
    content: `### Why Guest Posting is Essential for Modern SEO

Guest posting continues to be the single most potent white-hat search engine optimization tactic in 2026. By placing high-quality, relevant content on established external websites, you solve three critical marketing needs in one step: brand exposure, qualified referral traffic, and high-authority backlink equity.

However, the guest posting landscape has fundamentally matured. Search engines have grown extremely sophisticated at identifying synthetic link patterns, low-effort private blog networks (PBNs), and automated outreach programs. To achieve lasting, penalty-free ranking bumps, you must focus on **architectural relevance** and **site performance indicators** rather than sheer quantitative link volume.

---

### Key Metric Indicators: Ahrefs DR, Moz DA, and Spam Scores

When evaluating potential publishers on **Contenzo**, our experts evaluate five primary SEO metrics:
1. **Domain Rating (DR) & Domain Authority (DA):** Standard industry barometers reflecting overall link equity of the root domain. Seek a range of DR 40-90+ depending on budget.
2. **Organic Traffic Trend:** Never buy a backlink from a high-DA site whose traffic is in a nose-dive. This indicates active algorithmic penalty cycles.
3. **Trust Flow (TF) and Citation Flow (CF):** Developed by Majestic, a high TF to CF ratio (close to 1:1) denotes clean, non-spammy organic link neighborhoods.
4. **Spam Score:** Maintain targets under 5% to shield your site from indexation suppression.
5. **Niche Congruency:** The absolute gold standard of guest blogging. A link from a DR 50 blog inside your direct niche holds more weight than a DR 90 generic forum link.

---

### Step-by-Step Guest Posting Workflow

1. **Strategic Intent Audits:** Map your target anchor texts and landing pages. Diversify between naked URLs, branded queries, and informational long-tails.
2. **Marketplace Discovery:** Filter Contenzo's live database for matching categories, traffic minimums, authority scores, and niche-specific permissions.
3. **Drafting High-Value Content:** Avoid AI-slop articles. Authorship should be authoritative, including structural elements like lists, tables, charts, and expert references.
4. **Publishing & Indexation:** Contenzo handles coordination with the publisher automatically. Your link is guaranteed do-follow with continuous verification.

---

### Pitfalls to Avoid

- **Over-Optimizing Anchor Text:** Keep exact-match commercial anchor texts under 15% of your total backlink profile. Use brand and natural variations for the rest.
- **Ignoring Turnaround Time:** Plan campaigns ahead of key sales cycles. Utilize Contenzo's Turnaround Time filter to pick fast publishers (e.g., tech blogs with under 48 hours TAT).
- **Neglecting Multilingual Expansion:** Link building on local domains (like .de, .fr, .co.uk) yields high localized rank boosts with negligible local competition.`,
    category: 'SEO Strategy',
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=600&q=80',
    readTime: '6 Min Read',
    publishedAt: 'June 25, 2026'
  },
  {
    id: 'blog-2',
    title: 'How Authority Links Can Shield Your Business from Algorithmic Core Updates',
    slug: 'authority-links-shield-core-updates',
    summary: 'Analyze how authoritative search indexing protects web property rankings, why contextual links outperform, and how to configure optimal anchor-text distributions.',
    content: `### Understanding Search Algorithm Volatility

Search engines release dozens of major "Core Updates" annually, disrupting rankings and slashing organic visibility overnight for thousands of websites. These core updates are designed to refine content quality classifiers and prune artificial ranking models.

The primary defense against algorithmic volatility isn't chasing every minor update gossip; it is constructing a deep, foundational layer of trust. In the eyes of search crawlers, **trust is verified by external references**. High-authority, contextual backlinks behave like structural anchors, holding your keyword rankings secure during turbulent update releases.

---

### The Anatomy of an Algorithmic Shield Backlink

Not all backlinks provide insulation from penalties. To earn maximum ranking resilience, your link profile should consist of backlinks possessing these traits:

| Backlink Metric | Ideal Target Profile | Algorithmic Weight |
|---|---|---|
| Domain Rating (DR) | 50 - 90+ | High |
| Trust Flow (TF) | 30+ | Extreme |
| Monthly Organic Visits | 100K+ | High |
| Spam Score | < 3% | Vital Protection |
| Index Status | Fully Indexed in Google | Prerequisite |

---

### How Contextual Placement Drives Relevance

Search engines no longer analyze links as simple numeric nodes. Modern Natural Language Processing (NLP) parses the **entire surrounding paragraph** of a link to understand contextual intent. 

- **Poor Placement:** Sidebars, footer rolls, and isolated biographical resource blocks. These are flagged as low-value commercial placements.
- **Elite Placement:** Embedded contextually in the upper half of high-intent, long-form articles, naturally expanding on the reader's topic of interest. This contextual link flow distributes maximal PageRank equity.

---

### Best Practices on Contenzo for Multi-Tiered Link Profiles

To build a bulletproof link profile, use **Contenzo** to systematically acquire:
1. **Premium Press Releases:** Secure high-end brand name placements.
2. **Editorial Guest Posts:** Obtain context-dense informational backlinks on elite industry portals.
3. **Link Insertions:** Capitalize on older, pre-indexed articles that have already accumulated organic search authority.`,
    category: 'Algorithm Protection',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
    readTime: '5 Min Read',
    publishedAt: 'May 18, 2026'
  },
  {
    id: 'blog-3',
    title: 'Digital PR vs. Traditional Link Building: A Comprehensive 2026 Breakdown',
    slug: 'digital-pr-vs-traditional-link-building',
    summary: 'A deep comparative analysis of editorial outreach, guest blogging cost-effectiveness, turnaround ratios, and impact on brand equity metrics.',
    content: `### The Intersection of PR and SEO

Historically, Public Relations and Search Engine Optimization operated in distinct organizational silos. PR focused on brand sentiment, press relationships, and mainstream media reach. SEO focused on crawl patterns, directory optimization, and technical web hierarchies.

Today, these disciplines have merged into **Digital PR**. It represents the ultimate apex of modern outreach, generating top-tier media links, active social signals, and real-time organic brand interest.

---

### Comparative Evaluation Matrix

Let's dissect how Digital PR contrasts with standard Guest Posting across vital operational factors:

- **1. Velocity and Certainty:**
  - *Digital PR:* Highly unpredictable. A single campaign might secure coverage on the BBC, or completely flop depending on the daily news cycle.
  - *Guest Posting (Contenzo Marketplace):* 100% predictable. You choose the specific domain, approve the price, and receive guaranteed placement within a verified Turnaround Time (typically 2-4 days).

- **2. Cost and Accessibility:**
  - *Digital PR:* Requires major retained budgets ($3,000 - $10,000/month) with zero volume guarantees.
  - *Direct Guest Booking:* Highly democratic. Accessible to agencies and small-medium businesses starting at £99. Direct marketplace matching cuts out middleman agency overheads by 50-70%.

- **3. SEO Link Integrity:**
  - *Digital PR:* Many large news networks apply no-follow or sponsored attributes to all external links.
  - *Contenzo Guest Posts:* Strict editorial control guarantees do-follow link attributes, custom anchor texts, and continuous active indexation tracking.

---

### Integrating Both Into Your Growth Funnel

For optimal market dominance, enterprise organizations utilize a blended model. They allocate 20% of their outreach budget to high-exposure Digital PR campaigns to elevate top-level brand search volumes, and 80% to Contenzo's highly-targeted Guest Posting, Link Insertions, and Homepage links to systematically capture high-value commercial keywords.`,
    category: 'Digital PR',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80',
    readTime: '7 Min Read',
    publishedAt: 'April 09, 2026'
  }
];

export const INITIAL_KB_ARTICLES: KBArticle[] = [
  {
    id: 'kb-1',
    title: 'What is Contenzo and how does it protect buyers?',
    category: 'For Buyers',
    content: 'Contenzo is a direct-to-publisher guest post and link building marketplace. We eliminate agencies and middlemen, enabling buyers to purchase placements directly from vetted website owners. To protect buyers, we use an escrow-style wallet system: your payment is safely held by Contenzo and is only released to the seller after the guest post is fully published, verified do-follow, and matches your specifications.'
  },
  {
    id: 'kb-2',
    title: 'How do I submit an order and configure my backlinks?',
    category: 'For Buyers',
    content: '1. Browse the marketplace and apply filters to find websites that match your target DA, traffic, category, and price range.\n2. Click "Buy Now" on the desired website or add multiple sites to your cart.\n3. During checkout, provide your Target URL, anchor text, and detailed writing guidelines.\n4. You can write the article yourself or have our native writers compose optimized content for a minor additional fee.\n5. Once submitted, the seller has 3 days (or their specific turnaround time) to draft, publish, and submit the live URL for your final review.'
  },
  {
    id: 'kb-3',
    title: 'What are the requirements to list my website as a Seller?',
    category: 'For Sellers',
    content: 'To list your website on Contenzo, you must be the verified owner of the domain or have direct editorial access. All submitted websites undergo strict manual review by our quality control team. Your website must have: 1. A minimum of 5,000 monthly organic visitors (vetted via Google Search Console or third-party analytics), 2. Clean backlink profile with a Spam Score below 5%, 3. Domain Authority (DA) of 20+, 4. High-quality, regularly updated editorial content.'
  },
  {
    id: 'kb-4',
    title: 'How and when do Sellers receive payouts?',
    category: 'For Sellers',
    content: 'When a buyer completes a purchase, the funds are instantly displayed as "Escrow Balance" in your wallet. Once you publish the article and submit the live URL, the buyer has 3 days to review. Once approved (or automatically after 3 days of no complaints), the escrow funds are fully released into your "Available Balance". You can request withdrawals at any time via Stripe Connect, PayPal, Bank Transfer, or Crypto. Withdrawals are processed within 24 hours.'
  },
  {
    id: 'kb-5',
    title: 'How does the Contenzo Affiliate and Referral program work?',
    category: 'General',
    content: 'Contenzo features a highly lucrative dual referral program. Your unique referral link can be found in your dashboard. When you refer a Buyer, you earn a lifetime commission of 5% on all of their guest post purchases. When you refer a Seller, you earn 2% on all of their sales. Referral earnings are instantly credited to your wallet in cash, and can be withdrawn or used to purchase links directly.'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: 'CONTENZO10', discountType: 'percentage', value: 10, expiryDate: '2026-12-31', active: true },
  { code: 'WELCOME20', discountType: 'fixed', value: 20, expiryDate: '2026-08-31', active: true },
  { code: 'VIPDEAL', discountType: 'percentage', value: 15, expiryDate: '2026-10-31', active: true }
];
