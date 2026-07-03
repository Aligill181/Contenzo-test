export type UserRole = 'buyer' | 'seller' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
  walletBalance: number;
  referralCode: string;
  referredBy?: string;
  joinedAt: string;
}

export interface Listing {
  id: string;
  domain: string;
  logo: string;
  title: string;
  description: string;
  screenshot: string;
  traffic: number;
  trafficHistory: { name: string; traffic: number }[];
  da: number;
  dr: number;
  tf: number;
  cf: number;
  spamScore: number;
  price: number;
  categories: string[];
  country: string;
  language: string;
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  verified: boolean;
  acceptsCasino: boolean;
  acceptsCrypto: boolean;
  acceptsCbd: boolean;
  acceptsBetting: boolean;
  acceptsAdult: boolean;
  turnaroundTime: string;
  linkType: 'DoFollow' | 'NoFollow' | 'Sponsored';
  homepageLink: boolean;
  approved: boolean;
  createdAt: string;
}

export type OrderStatus = 'pending' | 'writing' | 'review' | 'published' | 'cancelled';

export interface Order {
  id: string;
  listingId: string;
  listingDomain: string;
  listingPrice: number;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  anchorText: string;
  targetUrl: string;
  requirements: string;
  articleContent?: string;
  publishedUrl?: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  invoicePdfUrl?: string;
  taxAmount: number;
  totalAmount: number;
  hasReview: boolean;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'purchase' | 'earnings' | 'referral';
  amount: number;
  description: string;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod?: string;
  createdAt: string;
}

export interface WithdrawRequest {
  id: string;
  sellerId: string;
  sellerName: string;
  amount: number;
  paymentMethod: string;
  details: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  attachmentName?: string;
  attachmentUrl?: string;
  createdAt: string;
}

export interface Chat {
  id: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  orderId?: string;
  lastMessageText: string;
  lastMessageTime: string;
  unreadCountBuyer: number;
  unreadCountSeller: number;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  message: string;
  category: 'Billing' | 'Order Issue' | 'Technical' | 'General';
  status: 'open' | 'closed';
  replies: {
    senderName: string;
    senderRole: string;
    text: string;
    createdAt: string;
  }[];
  createdAt: string;
}

export interface Review {
  id: string;
  listingId: string;
  orderId: string;
  buyerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  expiryDate: string;
  active: boolean;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  image: string;
  readTime: string;
  publishedAt: string;
}

export interface KBArticle {
  id: string;
  title: string;
  category: 'For Buyers' | 'For Sellers' | 'General';
  content: string;
}
