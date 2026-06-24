/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Sparkles, Check, CreditCard, DollarSign, Smartphone, ShieldCheck, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PremiumModalProps {
  onClose: () => void;
  onUpgradeSuccess: () => void;
}

export default function PremiumModal({ onClose, onUpgradeSuccess }: PremiumModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'1mo' | '6mo' | '12mo'>('6mo');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'mobile'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  interface PlanItem {
    name: string;
    price: number;
    rate: number;
    tag: string;
    save?: string;
  }

  const plans: Record<'1mo' | '6mo' | '12mo', PlanItem> = {
    '1mo': { name: '1 Month', price: 19.99, rate: 19.99, tag: 'Flex' },
    '6mo': { name: '6 Months', price: 59.99, rate: 9.99, tag: 'Most Popular', save: '50% Off' },
    '12mo': { name: '12 Months', price: 83.99, rate: 6.99, tag: 'Best Value', save: '65% Off' }
  };

  const benefits = [
    'Unlimited Swipes & Matches',
    'See Who Likes You & Match Instantly',
    'See Who Viewed Your Profile',
    '1 Free Profile Boost per Month (3x visibility)',
    'Advanced Matching Filters (Height, Education, Verified only)',
    'Exclusive Golden Premium Badge on your profile',
    'Priority Inbox (Your messages are shown first)'
  ];

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate network delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Wait a moment for the success animation, then trigger completion callback
      setTimeout(() => {
        onUpgradeSuccess();
      }, 2500);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row my-8 max-h-[90vh] md:max-h-none animate-in fade-in zoom-in-95 duration-200">
        
        {/* Left Panel: Plan description & Benefits */}
        <div className="flex-1 p-6 md:p-8 bg-gradient-to-br from-slate-50 to-pink-50/20 border-b md:border-b-0 md:border-r border-slate-200 overflow-y-auto">
          <div className="flex items-center space-x-2 text-pink-600 font-extrabold text-xs tracking-wider uppercase mb-3">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500/10" />
            <span>Premium Membership</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-slate-800 leading-tight">
            Unlock Your Perfect Connection
          </h3>
          <p className="text-sm text-slate-600 mt-2">
            Get exclusive features that increase matching likelihood by up to 300%.
          </p>

          <ul className="mt-6 space-y-3">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-start space-x-2.5 text-xs text-slate-700">
                <span className="w-4.5 h-4.5 rounded-full bg-pink-500/10 flex items-center justify-center shrink-0 text-pink-600">
                  <Check className="w-3 h-3" />
                </span>
                <span className="leading-tight">{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center space-x-3 text-xs text-slate-500">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span>Secure 256-bit SSL checkout. Cancel anytime.</span>
          </div>
        </div>

        {/* Right Panel: Subscription Selection & Checkout Form */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between overflow-y-auto bg-white">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-1.5 bg-slate-50 hover:bg-slate-100 rounded-full transition cursor-pointer"
            id="close-premium-btn"
          >
            <X className="w-5 h-5" />
          </button>

          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Package Selectors */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider">
                    Select Your Package
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.keys(plans) as Array<'1mo' | '6mo' | '12mo'>).map((key) => {
                      const plan = plans[key];
                      const isSelected = selectedPlan === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedPlan(key)}
                          className={`relative p-3.5 rounded-2xl border text-center flex flex-col justify-between h-32 transition duration-200 cursor-pointer ${
                            isSelected 
                              ? 'bg-pink-50/50 border-pink-500 shadow-lg shadow-pink-500/5' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {plan.tag && (
                            <span className={`absolute -top-2.5 left-1/2 -translate-x-1/2 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider text-nowrap whitespace-nowrap ${
                              isSelected ? 'bg-pink-500 text-white' : 'bg-slate-200 text-slate-700'
                            }`}>
                              {plan.tag}
                            </span>
                          )}
                          <span className="text-[11px] font-medium text-slate-500 block pt-1">{plan.name}</span>
                          <div className="my-1.5">
                            <span className="text-2xl font-black text-slate-800">${plan.rate}</span>
                            <span className="text-[10px] text-slate-500">/mo</span>
                          </div>
                          {plan.save ? (
                            <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded-md inline-block self-center">
                              {plan.save}
                            </span>
                          ) : (
                            <span className="text-[9px] font-medium text-slate-500">Pay monthly</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Payment Gateways Selector */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider">
                    Payment Method
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'card', name: 'Credit Card', icon: CreditCard },
                      { id: 'paypal', name: 'PayPal', icon: DollarSign },
                      { id: 'mobile', name: 'Mobile Money', icon: Smartphone }
                    ].map((method) => {
                      const Icon = method.icon;
                      const isSelected = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id as 'card' | 'paypal' | 'mobile')}
                          className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                            isSelected 
                              ? 'bg-slate-800 text-white border-slate-800' 
                              : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span className="text-[11px] truncate">{method.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Simulated Checkout Form */}
                <form onSubmit={handlePaymentSubmit} className="space-y-3.5">
                  {paymentMethod === 'card' && (
                    <div className="space-y-3 text-left">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Cardholder Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Jane Doe"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-pink-500 transition"
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Card Number</label>
                        <input
                          required
                          type="text"
                          maxLength={19}
                          placeholder="4111 2222 3333 4444"
                          value={cardNumber}
                          onChange={(e) => {
                            // Simple format spacing
                            const v = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                            setCardNumber(v);
                          }}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-pink-500 transition"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Expiration</label>
                          <input
                            required
                            type="text"
                            maxLength={5}
                            placeholder="MM/YY"
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-pink-500 transition text-center"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">CVV</label>
                          <input
                            required
                            type="password"
                            maxLength={3}
                            placeholder="123"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-pink-500 transition text-center"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-center space-y-2 shadow-sm">
                      <p className="text-xs text-amber-600 font-medium">
                        You will be redirected to PayPal to complete your purchase of <strong>${plans[selectedPlan].price}</strong>.
                      </p>
                      <input
                        required
                        type="email"
                        placeholder="your-paypal@email.com"
                        className="w-full max-w-xs mx-auto bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-amber-500 transition"
                      />
                    </div>
                  )}

                  {paymentMethod === 'mobile' && (
                    <div className="space-y-3">
                      <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl text-center text-xs text-emerald-600 shadow-sm">
                        Enter your mobile number to receive a payment request prompt (Flutterwave / M-Pesa).
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Phone Number</label>
                        <input
                          required
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full mt-4 font-black text-sm bg-gradient-to-r from-pink-500 to-orange-400 hover:opacity-95 active:scale-95 text-white py-3.5 rounded-full transition shadow-lg shadow-pink-500/10 flex items-center justify-center space-x-2 cursor-pointer animate-pulse-subtle"
                    id="submit-premium-payment-btn"
                  >
                    {isProcessing ? (
                      <span className="flex items-center space-x-2">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Processing secure payment...</span>
                      </span>
                    ) : (
                      <>
                        <Sparkles className="w-4.5 h-4.5 fill-white/10" />
                        <span>Pay ${plans[selectedPlan].price} & Upgrade Now</span>
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center space-y-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-500/10 blur-2xl rounded-full scale-125 animate-pulse" />
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-amber-500 to-pink-500 flex items-center justify-center text-white font-bold text-3xl shadow-xl shadow-pink-500/10 relative z-10">
                    <Star className="w-10 h-10 fill-amber-300 stroke-amber-100" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl font-black text-slate-800">Welcome to Spark Premium!</h3>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto">
                    Your account has been upgraded. Get ready for unlimited matching, boosts, and golden badges!
                  </p>
                </div>

                <div className="inline-flex items-center space-x-1.5 text-xs text-amber-600 font-bold bg-amber-500/10 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-wider">
                  <Check className="w-3.5 h-3.5" />
                  <span>Activation Successful</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
