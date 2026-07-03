import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { MarketplaceView } from './views/MarketplaceView';
import { BuyerDashboard } from './views/BuyerDashboard';
import { SellerDashboard } from './views/SellerDashboard';
import { AdminDashboard } from './views/AdminDashboard';
import { BlogView } from './views/BlogView';
import { KnowledgeBaseView } from './views/KnowledgeBaseView';
import { BrandingKit } from './components/Logo';
import { 
  Listing, 
  Order, 
  WalletTransaction, 
  WithdrawRequest, 
  Chat, 
  Message, 
  SupportTicket, 
  User, 
  Coupon,
  UserRole,
  OrderStatus
} from './types';
import { 
  INITIAL_WEBSITES, 
  INITIAL_BLOG_ARTICLES, 
  INITIAL_KB_ARTICLES, 
  INITIAL_COUPONS 
} from './data';

// Initial Mock Users
const INITIAL_USERS: User[] = [
  {
    id: 'usr-buyer',
    name: 'Marcus Vance',
    email: 'marcus@fintechscaleup.co.uk',
    role: 'buyer',
    walletBalance: 2450.00,
    avatar: 'MV',
    referralCode: 'MARCUS20',
    joinedAt: '2026-01-10'
  },
  {
    id: 'usr-seller',
    name: 'Elena Rostov',
    email: 'elena@techoutreach.de',
    role: 'seller',
    walletBalance: 840.00,
    avatar: 'ER',
    referralCode: 'ELENA88',
    joinedAt: '2026-02-15'
  },
  {
    id: 'usr-admin',
    name: 'Contenzo Moderator',
    email: 'moderator@contenzo.co.uk',
    role: 'admin',
    walletBalance: 12500.00,
    avatar: 'AD',
    referralCode: 'CONTENZO100',
    joinedAt: '2025-12-01'
  }
];

export default function App() {
  // Global Session States
  const [currentView, setCurrentView] = useState<string>('home');
  const [userRole, setUserRole] = useState<UserRole>('buyer');
  const [currency, setCurrency] = useState<'GBP' | 'USD' | 'EUR'>('GBP');
  const [language, setLanguage] = useState<'EN' | 'FR' | 'DE'>('EN');

  // Core Data Tables (Pre-seeded with mock states for direct high-fidelity showcase)
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [listings, setListings] = useState<Listing[]>(INITIAL_WEBSITES);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [cart, setCart] = useState<Listing[]>([]);
  const [wishlist, setWishlist] = useState<Listing[]>([]);
  const [notifications, setNotifications] = useState<{ id: string; text: string; time: string; read: boolean }[]>([
    { id: 'notif-1', text: 'Welcome to Contenzo! Your peer-to-peer SEO and Digital PR Marketplace is fully active.', time: 'Just Now', read: false },
    { id: 'notif-2', text: 'Payment escrow verified for Order ORD-9842. Writer is drafting content.', time: '2 hours ago', read: false }
  ]);

  const handleMarkNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  // Initial Placements pre-seeded so the user instantly sees realistic campaigns
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-9842',
      buyerId: 'usr-buyer',
      buyerName: 'Marcus Vance',
      sellerId: 'usr-seller',
      sellerName: 'Elena Rostov',
      listingId: 'lst-1',
      listingDomain: 'techradar.co.uk',
      listingPrice: 350.00,
      taxAmount: 70.00,
      totalAmount: 420.00,
      targetUrl: 'https://fintechscaleup.co.uk/saas-features',
      anchorText: 'cloud based bookkeeping solution',
      requirements: 'Incorporate organically in the main SaaS productivity paragraph.',
      status: 'published',
      publishedUrl: 'https://techradar.co.uk/blog/modern-bookkeeping-saas-2026',
      articleContent: 'The growth of cloud based bookkeeping solutions is enabling smaller firms to scale up operations without manual ledger processing overhead...',
      hasReview: true,
      createdAt: '2026-06-15',
      updatedAt: '2026-06-18'
    },
    {
      id: 'ORD-5510',
      buyerId: 'usr-buyer',
      buyerName: 'Marcus Vance',
      sellerId: 'usr-seller',
      sellerName: 'Elena Rostov',
      listingId: 'lst-2',
      listingDomain: 'financejournal.com',
      listingPrice: 180.00,
      taxAmount: 36.00,
      totalAmount: 216.00,
      targetUrl: 'https://fintechscaleup.co.uk/investment',
      anchorText: 'growth market portfolio optimization',
      requirements: 'Must be within a permanent guest post do-follow link.',
      status: 'writing',
      hasReview: false,
      createdAt: '2026-06-25',
      updatedAt: '2026-06-25'
    }
  ]);

  // Initial Ledgers
  const [transactions, setTransactions] = useState<WalletTransaction[]>([
    {
      id: 'TX-4401',
      userId: 'usr-buyer',
      type: 'deposit',
      amount: 1500.00,
      status: 'completed',
      description: 'Funded wallet via Stripe Card',
      paymentMethod: 'Stripe Credit Card',
      createdAt: '2026-06-14 10:12'
    },
    {
      id: 'TX-4402',
      userId: 'usr-buyer',
      type: 'purchase',
      amount: -420.00,
      status: 'completed',
      description: 'Escrow lock guest post on techradar.co.uk',
      paymentMethod: 'Escrow Lock Order ORD-9842',
      createdAt: '2026-06-15 11:45'
    },
    {
      id: 'TX-4403',
      userId: 'usr-seller',
      type: 'earnings',
      amount: 420.00,
      status: 'completed',
      description: 'Escrow payout release guest post on techradar.co.uk',
      paymentMethod: 'Escrow Payout Release ORD-9842',
      createdAt: '2026-06-18 14:20'
    }
  ]);

  const [withdrawRequests, setWithdrawRequests] = useState<WithdrawRequest[]>([
    {
      id: 'WD-201',
      sellerId: 'usr-seller',
      sellerName: 'Elena Rostov',
      amount: 300.00,
      paymentMethod: 'UK Bank Transfer',
      status: 'completed',
      createdAt: '2026-06-20',
      details: 'Account: 77169861, Sort Code: 40-11-22'
    }
  ]);

  // Support Ticketing Data
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([
    {
      id: 'TCK-850',
      userId: 'usr-buyer',
      userName: 'Marcus Vance',
      subject: 'VAT Credit on International Transaction',
      category: 'Billing',
      message: 'My firm is VAT registered in Germany (DE). Can we acquire a reversed tax charge invoices for our guest blog orders?',
      status: 'open',
      createdAt: '2026-06-24 09:30',
      replies: [
        {
          senderName: 'Contenzo Finance',
          senderRole: 'Support Team',
          text: 'Hi Marcus, yes, we can process a VAT refund if you provide a valid EU VAT number. Please submit your VAT ID here and we will update your profile billing ledger accordingly.',
          createdAt: '2026-06-24 14:00'
        }
      ]
    }
  ]);

  // Chat/Messages Data
  const [chats, setChats] = useState<Chat[]>([
    {
      id: 'cht-1',
      buyerId: 'usr-buyer',
      buyerName: 'Marcus Vance',
      sellerId: 'usr-seller',
      sellerName: 'Elena Rostov',
      lastMessageText: 'Sure, I will draft the Technology Guest post by tomorrow morning.',
      lastMessageTime: '2026-06-26 15:40',
      unreadCountBuyer: 0,
      unreadCountSeller: 0
    }
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      chatId: 'cht-1',
      senderId: 'usr-buyer',
      senderName: 'Marcus Vance',
      senderRole: 'buyer',
      text: 'Hi Elena, regarding the guest post order on techradar.co.uk - can you ensure the anchor text is integrated contextually within the first 300 words?',
      createdAt: '2026-06-26 15:10'
    },
    {
      id: 'msg-2',
      chatId: 'cht-1',
      senderId: 'usr-seller',
      senderName: 'Elena Rostov',
      senderRole: 'seller',
      text: 'Sure, I will draft the Technology Guest post by tomorrow morning.',
      createdAt: '2026-06-26 15:40'
    }
  ]);

  // Find active buyer / seller profile depending on session switcher
  const currentUser = users.find(u => u.role === userRole) || users[0];

  // Currency Symbols and Rates (£ GBP is base 1.0)
  const currencySymbolMap = {
    GBP: '£',
    USD: '$',
    EUR: '€'
  };

  const currencyRateMap = {
    GBP: 1.0,
    USD: 1.30,
    EUR: 1.18
  };

  const currentCurrencySymbol = currencySymbolMap[currency];
  const currentCurrencyRate = currencyRateMap[currency];

  // Global State sync across roles
  useEffect(() => {
    // If user flips role, automatically guide view to corresponding panel dashboards
    if (currentView === 'dashboard') {
      // stay on dashboard but will render the active role dashboard
    }
  }, [userRole]);

  // --- HANDLERS ---

  // Shopping Cart logic
  const handleAddToCart = (listing: Listing) => {
    if (cart.some(item => item.id === listing.id)) return;
    setCart([...cart, listing]);
  };

  const handleRemoveFromCart = (listingId: string) => {
    setCart(cart.filter(item => item.id !== listingId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Transaction order lock & escrow creation
  const handlePlaceOrders = (
    ordersData: {
      listingId: string;
      anchorText: string;
      targetUrl: string;
      requirements: string;
      price: number;
    }[],
    appliedCoupon?: string,
    discountValue?: number
  ) => {
    const newPlacedOrders: Order[] = [];
    let totalPaid = 0;

    ordersData.forEach(od => {
      const targetListing = listings.find(l => l.id === od.listingId);
      if (!targetListing) return;

      // Apply coupon calculations
      let listingPrice = od.price;
      if (appliedCoupon && discountValue) {
        // Mock percentage deduction
        listingPrice = Math.round(od.price * (1 - discountValue / 100));
      }

      const taxAmount = Math.round(listingPrice * 0.20); // 20% standard VAT
      const totalAmount = listingPrice + taxAmount;
      totalPaid += totalAmount;

      const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

      newPlacedOrders.push({
        id: orderId,
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        sellerId: targetListing.sellerId,
        sellerName: targetListing.sellerName,
        listingId: targetListing.id,
        listingDomain: targetListing.domain,
        listingPrice: od.price,
        taxAmount,
        totalAmount,
        targetUrl: od.targetUrl,
        anchorText: od.anchorText,
        requirements: od.requirements,
        status: 'pending',
        hasReview: false,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      });
    });

    // Update orders state
    setOrders([...orders, ...newPlacedOrders]);

    // Deduct user balance
    setUsers(users.map(u => {
      if (u.id === currentUser.id) {
        return {
          ...u,
          walletBalance: Math.max(0, u.walletBalance - totalPaid)
        };
      }
      return u;
    }));

    // Record Ledger Logs
    const newTxList: WalletTransaction[] = newPlacedOrders.map(o => ({
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      type: 'purchase',
      amount: -o.totalAmount,
      status: 'completed',
      description: `Escrow lock order for ${o.listingDomain}`,
      paymentMethod: `Escrow Lock Order ${o.id}`,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    }));

    setTransactions([...transactions, ...newTxList]);

    // Flip view to orders dashboard automatically
    setCurrentView('dashboard');
  };

  // Add website listing by seller
  const handleAddListing = (listingData: Omit<Listing, 'id' | 'sellerId' | 'sellerName' | 'sellerRating' | 'verified' | 'approved' | 'createdAt'>) => {
    const newListing: Listing = {
      ...listingData,
      id: `lst-${listings.length + 1}`,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerRating: 4.9,
      verified: true,
      approved: false, // Waits for Admin approval
      createdAt: new Date().toISOString().split('T')[0]
    };

    setListings([newListing, ...listings]);
  };

  // Admin approves newly created domain
  const handleApproveListing = (listingId: string) => {
    setListings(listings.map(l => {
      if (l.id === listingId) {
        return { ...l, approved: true };
      }
      return l;
    }));
  };

  // Add Promo code inside Admin portal
  const handleAddCoupon = (newCoupon: Coupon) => {
    setCoupons([newCoupon, ...coupons]);
  };

  const handleToggleCoupon = (code: string) => {
    setCoupons(coupons.map(c => {
      if (c.code === code) {
        return { ...c, active: !c.active };
      }
      return c;
    }));
  };

  // Seed funds
  const handleModifyUserBalance = (userId: string, amount: number) => {
    setUsers(users.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          walletBalance: u.walletBalance + amount
        };
      }
      return u;
    }));

    // Record transaction
    const newTx: WalletTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId,
      type: 'deposit',
      amount,
      status: 'completed',
      description: 'Admin balance adjustment',
      paymentMethod: 'Admin Ledger Grant',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setTransactions([newTx, ...transactions]);
  };

  // Wallet deposits
  const handleDeposit = (amount: number, method: string) => {
    setUsers(users.map(u => {
      if (u.id === currentUser.id) {
        return {
          ...u,
          walletBalance: u.walletBalance + amount
        };
      }
      return u;
    }));

    const newTx: WalletTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      type: 'deposit',
      amount,
      status: 'completed',
      description: `Wallet topup via ${method}`,
      paymentMethod: method,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setTransactions([newTx, ...transactions]);
  };

  // Wallet payouts
  const handleRequestWithdraw = (amount: number, method: string, details: string) => {
    // Deduct user balance instantly
    setUsers(users.map(u => {
      if (u.id === currentUser.id) {
        return {
          ...u,
          walletBalance: Math.max(0, u.walletBalance - amount)
        };
      }
      return u;
    }));

    const newRequest: WithdrawRequest = {
      id: `WD-${Math.floor(200 + Math.random() * 800)}`,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      amount,
      paymentMethod: method,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      details
    };

    setWithdrawRequests([newRequest, ...withdrawRequests]);

    const newTx: WalletTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      type: 'withdrawal',
      amount: -amount,
      status: 'pending',
      description: `Requested withdrawal to ${method}`,
      paymentMethod: method,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setTransactions([newTx, ...transactions]);
  };

  // Chat message send
  const handleSendMessage = (chatId: string, text: string, attachmentName?: string) => {
    const messageId = `msg-${messages.length + 1}`;
    const newMsg: Message = {
      id: messageId,
      chatId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      text,
      attachmentName,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setMessages([...messages, newMsg]);

    // Update chat index list
    setChats(chats.map(c => {
      if (c.id === chatId) {
        return {
          ...c,
          lastMessageText: text,
          lastMessageTime: new Date().toISOString().replace('T', ' ').slice(0, 16)
        };
      }
      return c;
    }));

    // Trigger instant mock response after 2.5 seconds to make chat feel highly dynamic!
    setTimeout(() => {
      const botResponse: Message = {
        id: `msg-${messages.length + 2}`,
        chatId,
        senderId: currentUser.role === 'buyer' ? 'usr-seller' : 'usr-buyer',
        senderName: currentUser.role === 'buyer' ? 'Elena Rostov' : 'Marcus Vance',
        senderRole: currentUser.role === 'buyer' ? 'seller' : 'buyer',
        text: `Got your message. I am reviewing the context requirements and details. I will update the order tracking panel shortly.`,
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
      };

      setMessages(prev => [...prev, botResponse]);

      setChats(prevChats => prevChats.map(c => {
        if (c.id === chatId) {
          return {
            ...c,
            lastMessageText: botResponse.text,
            lastMessageTime: botResponse.createdAt
          };
        }
        return c;
      }));
    }, 2500);
  };

  // Order timeline progression updates (Pending -> Writing -> Review -> Published)
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus, publishedUrl?: string, content?: string) => {
    setOrders(orders.map(o => {
      if (o.id === orderId) {
        const updated = { ...o, status };
        if (publishedUrl) updated.publishedUrl = publishedUrl;
        if (content) updated.articleContent = content;
        
        // If status reaches 'published', transfer the escrow payout to the seller's wallet!
        if (status === 'published') {
          // Add funds to seller account
          setUsers(prevUsers => prevUsers.map(u => {
            if (u.id === o.sellerId) {
              return {
                ...u,
                walletBalance: u.walletBalance + o.totalAmount
              };
            }
            return u;
          }));

          // Add transaction logs for seller
          const newTx: WalletTransaction = {
            id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
            userId: o.sellerId,
            type: 'earnings',
            amount: o.totalAmount,
            status: 'completed',
            description: `Escrow release payout for order ${orderId}`,
            paymentMethod: `Escrow Payout Release ${orderId}`,
            createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
          };
          setTransactions(prev => [...prev, newTx]);
        }

        return updated;
      }
      return o;
    }));
  };

  // Submit verified review
  const handleAddReview = (orderId: string, listingId: string, rating: number, comment: string) => {
    // Set order reviewed flag
    setOrders(orders.map(o => {
      if (o.id === orderId) {
        return { ...o, hasReview: true };
      }
      return o;
    }));

    // Optionally append review details to listings, etc.
    alert("Publisher review successfully recorded! Feedback has been indexed.");
  };

  // Create Support help ticket
  const handleAddSupportTicket = (subject: string, category: 'Billing' | 'Order Issue' | 'Technical' | 'General', message: string) => {
    const ticketId = `TCK-${Math.floor(100 + Math.random() * 900)}`;
    const newTicket: SupportTicket = {
      id: ticketId,
      userId: currentUser.id,
      userName: currentUser.name,
      subject,
      category,
      message,
      status: 'open',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      replies: []
    };

    setSupportTickets([newTicket, ...supportTickets]);

    // Automatically trigger mock helpful response from support team after 5 seconds!
    setTimeout(() => {
      const adminReply = {
        senderName: 'Contenzo Engineers',
        senderRole: 'Support Team',
        text: `Hello Marcus, thank you for reaching out. We have logged ticket ${ticketId} regarding ${category}. Our system specialists have been assigned and will resolve your concern within the hour.`,
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
      };

      setSupportTickets(prev => prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            replies: [...t.replies, adminReply]
          };
        }
        return t;
      }));
    }, 5000);
  };

  // Reply to active support ticket
  const handleAddTicketReply = (ticketId: string, replyText: string) => {
    const userReply = {
      senderName: currentUser.name,
      senderRole: currentUser.role,
      text: replyText,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setSupportTickets(supportTickets.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          replies: [...t.replies, userReply]
        };
      }
      return t;
    }));
  };

  // Wishlist toggle
  const handleToggleWishlist = (listing: Listing) => {
    const exists = wishlist.some(item => item.id === listing.id);
    if (exists) {
      setWishlist(wishlist.filter(item => item.id !== listing.id));
    } else {
      setWishlist([...wishlist, listing]);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F0F0F0] flex flex-col justify-between selection:bg-indigo-500 selection:text-white font-sans">
      
      {/* Sticky Top Navbar component */}
      <Navbar
        user={currentUser}
        onRoleChange={setUserRole}
        cart={cart}
        onViewChange={setCurrentView}
        activeView={currentView}
        language={language}
        onLanguageChange={setLanguage}
        currency={currency}
        onCurrencyChange={setCurrency}
        notifications={notifications}
        onMarkNotificationsAsRead={handleMarkNotificationsAsRead}
        onOpenCart={() => {
          setCurrentView('marketplace');
        }}
        wishlistCount={wishlist.length}
      />

      {/* Primary viewport board rendering */}
      <main className="flex-grow">
        
        {currentView === 'home' && (
          <HomeView
            listings={listings}
            onViewChange={setCurrentView}
            currencySymbol={currentCurrencySymbol}
            currencyRate={currentCurrencyRate}
          />
        )}

        {currentView === 'marketplace' && (
          <MarketplaceView
            listings={listings}
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onPlaceOrders={handlePlaceOrders}
            userBalance={currentUser.walletBalance}
            onAddTransaction={handleModifyUserBalance}
            currencySymbol={currentCurrencySymbol}
            currencyRate={currentCurrencyRate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentView === 'dashboard' && userRole === 'buyer' && (
          <BuyerDashboard
            currentUser={currentUser}
            orders={orders}
            listings={listings}
            wishlist={wishlist}
            transactions={transactions}
            chats={chats}
            messages={messages}
            supportTickets={supportTickets}
            onDeposit={handleDeposit}
            onSendMessage={handleSendMessage}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onAddReview={handleAddReview}
            onAddSupportTicket={handleAddSupportTicket}
            onAddTicketReply={handleAddTicketReply}
            onToggleWishlist={handleToggleWishlist}
            currencySymbol={currentCurrencySymbol}
            currencyRate={currentCurrencyRate}
          />
        )}

        {currentView === 'dashboard' && userRole === 'seller' && (
          <SellerDashboard
            currentUser={currentUser}
            orders={orders}
            listings={listings}
            transactions={transactions}
            withdrawRequests={withdrawRequests}
            chats={chats}
            messages={messages}
            onAddListing={handleAddListing}
            onSendMessage={handleSendMessage}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeposit={handleDeposit}
            onRequestWithdraw={handleRequestWithdraw}
            currencySymbol={currentCurrencySymbol}
            currencyRate={currentCurrencyRate}
          />
        )}

        {currentView === 'dashboard' && userRole === 'admin' && (
          <AdminDashboard
            listings={listings}
            orders={orders}
            users={users}
            coupons={coupons}
            onApproveListing={handleApproveListing}
            onAddCoupon={handleAddCoupon}
            onToggleCoupon={handleToggleCoupon}
            onModifyUserBalance={handleModifyUserBalance}
            currencySymbol={currentCurrencySymbol}
            currencyRate={currentCurrencyRate}
          />
        )}

        {currentView === 'blog' && (
          <BlogView articles={INITIAL_BLOG_ARTICLES} />
        )}

        {currentView === 'kb' && (
          <KnowledgeBaseView articles={INITIAL_KB_ARTICLES} />
        )}

        {currentView === 'branding' && (
          <div className="max-w-4xl mx-auto px-4 py-16">
            <BrandingKit />
          </div>
        )}

      </main>

      {/* Corporate Site Footer */}
      <Footer onViewChange={setCurrentView} />

    </div>
  );
}
