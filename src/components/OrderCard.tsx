import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  FileText, 
  Check, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  Download,
  AlertTriangle,
  MessageSquare
} from 'lucide-react';
import { Order, OrderStatus, UserRole } from '../types';

interface OrderCardProps {
  order: Order;
  role: UserRole;
  onUpdateStatus: (orderId: string, status: OrderStatus, publishedUrl?: string, content?: string) => void;
  onAddReview?: (orderId: string, listingId: string, rating: number, comment: string) => void;
  currencySymbol: string;
  currencyRate: number;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  order,
  role,
  onUpdateStatus,
  onAddReview,
  currencySymbol,
  currencyRate
}) => {
  const [expanded, setExpanded] = useState(false);
  const [draftContent, setDraftContent] = useState(order.articleContent || '');
  const [draftUrl, setDraftUrl] = useState(order.publishedUrl || '');
  
  // Review State
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const conPrice = Math.round(order.listingPrice * currencyRate);
  const conTax = Math.round(order.taxAmount * currencyRate);
  const conTotal = Math.round(order.totalAmount * currencyRate);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'published': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
      case 'review': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400';
      case 'writing': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400';
      case 'cancelled': return 'bg-rose-500/10 text-rose-600 dark:text-rose-400';
      default: return 'bg-slate-500/10 text-slate-600 dark:text-slate-400';
    }
  };

  const getStatusStep = (status: OrderStatus) => {
    switch (status) {
      case 'writing': return 1;
      case 'review': return 2;
      case 'published': return 3;
      case 'cancelled': return -1;
      default: return 0;
    }
  };

  const currentStep = getStatusStep(order.status);

  const handleSellerPublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftUrl.trim()) return;
    onUpdateStatus(order.id, 'published', draftUrl, draftContent);
  };

  const handleSellerSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStatus(order.id, 'review', undefined, draftContent);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddReview && comment.trim()) {
      onAddReview(order.id, order.listingId, rating, comment);
      setReviewSubmitted(true);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden font-sans">
      
      {/* Horizontal Header Bar */}
      <div className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-50 dark:border-slate-850 bg-slate-50/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 font-mono block">REF: {order.id}</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider py-0.5 px-2.5 rounded-full ${getStatusColor(order.status)}`}>
              {order.status}
            </span>
          </div>
          <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
            Guest Post on <span className="font-mono text-emerald-500 lowercase">{order.listingDomain}</span>
          </h4>
        </div>

        {/* Action icons row */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="text-left md:text-right">
            <span className="text-[10px] text-slate-400 block font-bold">Total Budget</span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-white font-mono">
              {currencySymbol}{conTotal}
            </span>
          </div>
          
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 border border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-350 rounded-xl transition"
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Progress timeline tracker */}
      {order.status !== 'cancelled' && (
        <div className="px-5 py-4 border-b border-slate-50 dark:border-slate-850 bg-slate-50/30 dark:bg-slate-900/5">
          <div className="flex items-center justify-between relative max-w-xl mx-auto py-1">
            {/* Timeline connectors */}
            <div className="absolute left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 top-1/2 -translate-y-1/2 z-0">
              <div 
                className="h-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              ></div>
            </div>

            {/* Steps */}
            {[
              { idx: 0, label: 'Order Lock', sub: 'Placed' },
              { idx: 1, label: 'Content Draft', sub: 'Writing' },
              { idx: 2, label: 'Buyer Audit', sub: 'Approval' },
              { idx: 3, label: 'Live Link', sub: 'Published' }
            ].map((step) => {
              const done = currentStep >= step.idx;
              const active = currentStep === step.idx;

              return (
                <div key={step.idx} className="flex flex-col items-center relative z-10 text-center">
                  <div className={`h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold border transition ${
                    done 
                      ? 'bg-emerald-500 border-emerald-500 text-white shadow-xs' 
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500'
                  } ${active ? 'ring-4 ring-emerald-500/20 scale-110' : ''}`}>
                    {done ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : step.idx + 1}
                  </div>
                  <span className="text-[10px] font-extrabold text-slate-800 dark:text-slate-200 mt-1.5 block">
                    {step.label}
                  </span>
                  <span className="text-[9px] text-slate-400 block font-medium">
                    {step.sub}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Expanded panel details */}
      {expanded && (
        <div className="p-6 space-y-6 border-t border-slate-50 dark:border-slate-850">
          
          {/* Detailed grid parameters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Target instructions */}
            <div className="space-y-3.5">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Target Specifications</h5>
              <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-900 rounded-xl p-4 space-y-2.5">
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">Target landing url</span>
                  <a href={order.targetUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 font-mono">
                    {order.targetUrl} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">Anchor Keywords Text</span>
                  <code className="text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                    "{order.anchorText}"
                  </code>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">Content Requirements / Context</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic bg-white dark:bg-slate-950 p-2 rounded.xl border border-slate-100 dark:border-slate-850 mt-1">
                    "{order.requirements || 'No specific parameters provided.'}"
                  </p>
                </div>
              </div>
            </div>

            {/* Financial Invoice Board */}
            <div className="space-y-3.5">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tax & Invoice Details</h5>
              <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-900 rounded-xl p-4 space-y-2.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-semibold">Post Placement Fee:</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300 font-mono">{currencySymbol}{conPrice}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-semibold">UK VAT (20%):</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300 font-mono">{currencySymbol}{conTax}</span>
                </div>
                <div className="border-t border-slate-200 dark:border-slate-800 pt-2 flex justify-between text-xs font-extrabold">
                  <span className="text-slate-800 dark:text-white uppercase tracking-wider">Total Paid:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-mono">{currencySymbol}{conTotal}</span>
                </div>
                
                {/* Download PDF button */}
                <button
                  type="button"
                  onClick={() => alert(`Invoice generated! Downloading: INVOICE_${order.id}.pdf with VAT Registration GB771671986`)}
                  className="w-full flex items-center justify-center gap-1.5 mt-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11px] hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold rounded-lg transition shadow-xs"
                >
                  <FileText className="h-3.5 w-3.5" /> Download Tax Invoice (PDF)
                </button>
              </div>
            </div>

          </div>

          {/* Workflow specific actions based on roles */}
          <div className="border-t border-slate-100 dark:border-slate-850 pt-5">
            {role === 'seller' && (
              <div className="space-y-4">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Seller Actions Console</h5>
                
                {order.status === 'pending' && (
                  <button
                    onClick={() => onUpdateStatus(order.id, 'writing')}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase rounded-lg transition"
                  >
                    Accept and Start Writing Content
                  </button>
                )}

                {order.status === 'writing' && (
                  <div className="space-y-3 p-4 border border-blue-500/20 bg-blue-500/5 rounded-xl">
                    <span className="text-xs font-bold text-blue-500 block">Submit Draft for Buyer Audit</span>
                    <textarea
                      placeholder="Insert the guest post text content here..."
                      rows={5}
                      value={draftContent}
                      onChange={(e) => setDraftContent(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs font-medium focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-200"
                    />
                    <button
                      onClick={handleSellerSubmitReview}
                      disabled={!draftContent.trim()}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 text-white font-bold text-xs uppercase rounded-lg transition"
                    >
                      Submit Content for Audit
                    </button>
                  </div>
                )}

                {order.status === 'review' && (
                  <form onSubmit={handleSellerPublish} className="space-y-3 p-4 border border-amber-500/20 bg-amber-500/5 rounded-xl">
                    <span className="text-xs font-bold text-amber-500 block flex items-center gap-1">
                      <Clock className="h-4 w-4" /> Content Submitted. Set Live Published URL once indexed:
                    </span>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        required
                        placeholder="e.g. https://techradar.co.uk/blog/future-of-saas-2026"
                        value={draftUrl}
                        onChange={(e) => setDraftUrl(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs focus:outline-none focus:border-amber-500 font-mono text-slate-850 dark:text-slate-200"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase rounded-lg transition flex-shrink-0"
                      >
                        Publish Live Link
                      </button>
                    </div>
                  </form>
                )}

                {order.status === 'published' && (
                  <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block mb-1">Live Guest Post Placement Details:</span>
                    <a href={order.publishedUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:underline flex items-center gap-1 font-mono break-all">
                      {order.publishedUrl} <ExternalLink className="h-3.5 w-3.5 text-emerald-500" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {role === 'buyer' && (
              <div className="space-y-4">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Buyer Actions Console</h5>
                
                {order.status === 'review' && (
                  <div className="space-y-3 p-4 border border-amber-500/20 bg-amber-500/5 rounded-xl">
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 block">Review Submitted Content Draft:</span>
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                      {order.articleContent || 'Reviewing submitted content draft details...'}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateStatus(order.id, 'published', 'https://techradar.co.uk/guest-post-published-live')}
                        className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase rounded-lg transition"
                      >
                        Approve Content & Release Escrow Payout
                      </button>
                    </div>
                  </div>
                )}

                {order.status === 'published' && (
                  <div className="space-y-4">
                    <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block mb-0.5">Live Guest Post verified!</span>
                        <a href={order.publishedUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:underline flex items-center gap-1 font-mono break-all">
                          {order.publishedUrl} <ExternalLink className="h-3.5 w-3.5 text-emerald-500" />
                        </a>
                      </div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 px-2 py-0.5 rounded font-bold uppercase">DoFollow Online</span>
                    </div>

                    {/* Verified Review Submission form */}
                    {onAddReview && !order.hasReview && !reviewSubmitted && (
                      <form onSubmit={handleReviewSubmit} className="space-y-3 bg-slate-50 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 p-4 rounded-xl">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">Submit Verified Publisher Review</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-400 font-semibold">Stars rating:</span>
                          <div className="flex gap-1 text-amber-500">
                            {[1, 2, 3, 4, 5].map(num => (
                              <button
                                key={num}
                                type="button"
                                onClick={() => setRating(num)}
                                className="hover:scale-110 transition"
                              >
                                <Star className={`h-4 w-4 ${rating >= num ? 'fill-current' : 'text-slate-300'}`} />
                              </button>
                            ))}
                          </div>
                        </div>
                        <input
                          type="text"
                          required
                          placeholder="What was your experience with this publisher? (e.g. Turnaround was quick, link is highly clean!)"
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase rounded-lg transition"
                        >
                          Submit Verified Review
                        </button>
                      </form>
                    )}

                    {reviewSubmitted && (
                      <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4" /> Thank you for submitting your verified feedback!
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
