import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  Plus, 
  History, 
  Banknote, 
  Check, 
  QrCode,
  ShieldCheck,
  AlertCircle,
  FileText
} from 'lucide-react';
import { User, WalletTransaction, WithdrawRequest } from '../types';

interface WalletSystemProps {
  user: User;
  transactions: WalletTransaction[];
  withdrawRequests?: WithdrawRequest[];
  onDeposit: (amount: number, method: string) => void;
  onRequestWithdraw?: (amount: number, method: string, details: string) => void;
  currencySymbol: string;
  currencyRate: number;
}

export const WalletSystem: React.FC<WalletSystemProps> = ({
  user,
  transactions,
  withdrawRequests = [],
  onDeposit,
  onRequestWithdraw,
  currencySymbol,
  currencyRate
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'deposit' | 'withdraw'>('overview');
  const [depositAmount, setDepositAmount] = useState<number>(100);
  const [depositMethod, setDepositMethod] = useState<string>('Stripe (Card)');
  
  // Withdraw State
  const [withdrawAmount, setWithdrawAmount] = useState<number>(50);
  const [withdrawMethod, setWithdrawMethod] = useState<string>('PayPal');
  const [withdrawDetails, setWithdrawDetails] = useState<string>('');

  const [txSuccess, setTxSuccess] = useState(false);
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  // Dynamic values in active currency
  const convertedBalance = user.walletBalance * currencyRate;

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (depositAmount <= 0) return;

    // Convert deposited amount back to base rate (GBP) before saving
    const baseAmount = depositAmount / currencyRate;
    onDeposit(baseAmount, depositMethod);
    
    setTxSuccess(true);
    setTimeout(() => {
      setTxSuccess(false);
      setActiveTab('overview');
    }, 2000);
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (withdrawAmount <= 0 || withdrawAmount > convertedBalance) return;

    if (onRequestWithdraw) {
      const baseAmount = withdrawAmount / currencyRate;
      onRequestWithdraw(baseAmount, withdrawMethod, withdrawDetails);
      
      setPayoutSuccess(true);
      setWithdrawDetails('');
      setTimeout(() => {
        setPayoutSuccess(false);
        setActiveTab('overview');
      }, 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden font-sans">
      
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-100 dark:border-slate-850">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider transition border-b-2 ${
            activeTab === 'overview'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-900/40'
          }`}
        >
          Ledger Overview
        </button>
        <button
          onClick={() => setActiveTab('deposit')}
          className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider transition border-b-2 ${
            activeTab === 'deposit'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-900/40'
          }`}
        >
          Add Funds
        </button>
        {user.role === 'seller' && (
          <button
            onClick={() => setActiveTab('withdraw')}
            className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider transition border-b-2 ${
              activeTab === 'withdraw'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-900/40'
            }`}
          >
            Withdraw Payout
          </button>
        )}
      </div>

      <div className="p-6">
        
        {/* Tab A: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Balance Visual Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 dark:bg-slate-950 p-5 rounded-2xl text-white border border-slate-800 flex items-center justify-between relative overflow-hidden">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Available Balance</span>
                  <span className="text-2xl font-black font-mono">
                    {currencySymbol}{convertedBalance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold block flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" /> Guaranteed by Contenzo Escrow
                  </span>
                </div>
                <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                  <Wallet className="h-6 w-6" />
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-150 dark:border-slate-900 flex items-center justify-between">
                <div className="space-y-1 text-slate-700 dark:text-slate-350">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Account Type</span>
                  <span className="text-lg font-black uppercase tracking-wide">
                    {user.role} wallet
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold block">
                    ID Ref: <span className="font-mono text-slate-500">{user.id}</span>
                  </span>
                </div>
                <button 
                  onClick={() => setActiveTab('deposit')}
                  className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs py-2 px-3.5 rounded-xl transition shadow-xs"
                >
                  <Plus className="h-4 w-4" /> Deposit
                </button>
              </div>
            </div>

            {/* Transactions Log Table */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <History className="h-4 w-4" /> Wallet Transaction Logs
              </h4>
              
              <div className="border border-slate-150 dark:border-slate-850 rounded-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-850 bg-slate-50/20">
                {transactions.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No historic transactions found in database ledger.
                  </div>
                ) : (
                  transactions.map(tx => {
                    const isCredit = tx.type === 'deposit' || tx.type === 'earnings' || tx.type === 'referral';
                    const txConvertedAmount = tx.amount * currencyRate;

                    return (
                      <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl flex-shrink-0 ${isCredit ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400'}`}>
                            {isCredit ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-850 dark:text-slate-200 block">
                              {tx.description}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1.5 mt-0.5">
                              {tx.createdAt} • {tx.paymentMethod || 'Wallet Account'}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className={`text-sm font-black font-mono block ${isCredit ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-350'}`}>
                            {isCredit ? '+' : '-'}{currencySymbol}{txConvertedAmount.toFixed(2)}
                          </span>
                          <span className="text-[9px] uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded-full">
                            {tx.status}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>
        )}

        {/* Tab B: Deposit / Add Cash */}
        {activeTab === 'deposit' && (
          <form onSubmit={handleDepositSubmit} className="space-y-6">
            
            {txSuccess ? (
              <div className="p-8 text-center space-y-2">
                <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-500 mx-auto animate-bounce">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Deposit Verified!</h4>
                <p className="text-xs text-slate-400">Funds have been added securely to your available cash balances.</p>
              </div>
            ) : (
              <>
                <div className="flex items-start gap-3 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <p className="text-xs leading-relaxed">
                    Contenzo integrates secure bank-level 256-bit encryption. All deposits are stored securely and protected under our guest post delivery escrow guarantees.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
                      Select Payment Method
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'Stripe (Card)', label: 'Credit Card', icon: '💳' },
                        { id: 'PayPal', label: 'PayPal', icon: '🅿️' },
                        { id: 'Bank Wire', label: 'Bank Transfer', icon: '🏛️' },
                        { id: 'Crypto', label: 'Crypto (BTC/USDT)', icon: '🪙' }
                      ].map(method => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setDepositMethod(method.id)}
                          className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                            depositMethod === method.id
                              ? 'border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400'
                              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="text-lg">{method.icon}</span>
                          <span className="text-xs font-bold">{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Enter Deposit Amount ({currencySymbol})
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="20"
                        required
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 pl-8 text-sm font-bold font-mono focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-slate-200"
                      />
                      <span className="absolute left-3.5 top-3 text-sm font-bold text-slate-400">{currencySymbol}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">Minimum deposit is {currencySymbol}20.00</span>
                  </div>

                  {depositMethod === 'Stripe (Card)' && (
                    <div className="space-y-3 bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-150 dark:border-slate-900">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Credit Card details</span>
                      <div className="grid grid-cols-1 gap-2.5">
                        <input
                          type="text"
                          required
                          placeholder="Card Number: 4111 2222 3333 4444"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            placeholder="MM/YY"
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                          />
                          <input
                            type="password"
                            required
                            maxLength={3}
                            placeholder="CVC"
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {depositMethod === 'Crypto' && (
                    <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-150 dark:border-slate-900 text-center space-y-3">
                      <div className="h-24 w-24 bg-white p-2 rounded-xl mx-auto flex items-center justify-center border border-slate-200">
                        <QrCode className="h-full w-full text-slate-800" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">USDT TRC-20 Address</span>
                        <code className="text-[10px] bg-slate-200 dark:bg-slate-800 p-1.5 rounded text-slate-600 dark:text-slate-400 select-all block break-all font-mono font-bold">
                          TX5s39k8DhnC2Hdkq920Xhs02KsdmE9w8c
                        </code>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-xs cursor-pointer"
                >
                  Verify and complete deposit of {currencySymbol}{depositAmount}
                </button>
              </>
            )}

          </form>
        )}

        {/* Tab C: Withdrawals */}
        {activeTab === 'withdraw' && (
          <form onSubmit={handleWithdrawSubmit} className="space-y-6">
            
            {payoutSuccess ? (
              <div className="p-8 text-center space-y-2">
                <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-500 mx-auto animate-bounce">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Withdrawal Registered!</h4>
                <p className="text-xs text-slate-400">Your transfer request has been submitted for Admin approval. Usually dispatched within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-400">
                  <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-amber-500" />
                  <div className="text-xs leading-relaxed">
                    Withdrawals are processed every business day at 17:00 UTC. Maximum individual withdrawal is limited to your Available Balance of <span className="font-extrabold text-slate-800 dark:text-white">{currencySymbol}{convertedBalance.toFixed(2)}</span>.
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
                      Transfer Conduit
                    </label>
                    <select
                      value={withdrawMethod}
                      onChange={(e) => setWithdrawMethod(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-700 dark:text-slate-350"
                    >
                      <option value="PayPal">PayPal Business Account</option>
                      <option value="Stripe Connect">Stripe Express Payout</option>
                      <option value="Bank Wire">International IBAN Wire</option>
                      <option value="Bitcoin">BTC Direct Address</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Amount to Withdraw ({currencySymbol})
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="10"
                        max={convertedBalance}
                        required
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 pl-8 text-sm font-bold font-mono focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-slate-200"
                      />
                      <span className="absolute left-3.5 top-3 text-sm font-bold text-slate-400">{currencySymbol}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Destination Details / Address
                    </label>
                    <textarea
                      required
                      placeholder="e.g. your-email@paypal.com or IBAN details..."
                      rows={3}
                      value={withdrawDetails}
                      onChange={(e) => setWithdrawDetails(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-500 font-mono text-slate-800 dark:text-slate-200 placeholder-slate-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={withdrawAmount <= 0 || withdrawAmount > convertedBalance}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-xs cursor-pointer"
                >
                  Authorize Payout of {currencySymbol}{withdrawAmount}
                </button>
              </>
            )}

          </form>
        )}

      </div>
    </div>
  );
};
