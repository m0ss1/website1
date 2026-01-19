
import React from 'react';
import { ViewType } from '../App';

interface CheckoutViewProps {
  step: ViewType;
  setView: (view: ViewType) => void;
  cartItems: any[];
  cartTotal: number;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ step, setView, cartItems, cartTotal }) => {
  const isReview = step === 'checkout-review';
  const isPayment = step === 'checkout-payment';
  const isShipping = step === 'checkout-shipping';

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12">
      <div className="mb-12 max-w-[800px] mx-auto">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2"></div>
          <div className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 transition-all duration-500" style={{ width: isShipping ? '0%' : isPayment ? '50%' : '100%' }}></div>
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ring-8 ring-background ${isShipping ? 'bg-primary shadow-[0_0_15px_rgba(109,19,236,0.5)]' : 'bg-primary'}`}>
              <span className="material-symbols-outlined">{isShipping ? 'local_shipping' : 'check'}</span>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${isShipping ? 'text-primary' : 'text-primary/60'}`}>Shipping</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ring-8 ring-background transition-all ${isPayment ? 'bg-primary shadow-[0_0_15px_rgba(109,19,236,0.5)] text-white' : !isShipping ? 'bg-primary text-white' : 'bg-card text-slate-500 border border-white/5'}`}>
              <span className="material-symbols-outlined">{isPayment || isShipping ? 'payments' : 'check'}</span>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${isPayment ? 'text-primary' : 'text-slate-500'}`}>Payment</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ring-8 ring-background transition-all ${isReview ? 'bg-primary shadow-[0_0_15px_rgba(109,19,236,0.5)] text-white' : 'bg-card text-slate-500 border border-white/5'}`}>
              <span className="material-symbols-outlined">visibility</span>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${isReview ? 'text-primary' : 'text-slate-500'}`}>Review</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          {isShipping && (
            <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h1 className="text-3xl font-bold text-white">Shipping Logistics</h1>
              <div className="bg-card rounded-2xl p-8 border border-white/5 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">First Name</label>
                    <input className="bg-background border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Alex" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Last Name</label>
                    <input className="bg-background border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Sterling" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Address</label>
                  <input className="bg-background border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="1024 Silicon Valley Blvd" />
                </div>
                <button onClick={() => setView('checkout-payment')} className="w-full h-14 bg-primary rounded-xl font-bold text-white shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all">
                  Next: Payment Method
                </button>
              </div>
            </section>
          )}

          {isPayment && (
            <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h1 className="text-3xl font-bold text-white">Payment Method</h1>
              <div className="bg-card rounded-2xl p-8 border border-white/5 space-y-6">
                <div className="flex flex-col gap-4">
                  <label className="flex items-center gap-4 p-5 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer">
                    <div className="size-5 rounded-full border-2 border-primary flex items-center justify-center">
                      <div className="size-2.5 bg-primary rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-white">Credit / Debit Card</p>
                      <p className="text-xs text-slate-500">Secure encrypted transaction</p>
                    </div>
                    <span className="material-symbols-outlined text-slate-500">credit_card</span>
                  </label>
                  <label className="flex items-center gap-4 p-5 rounded-xl border border-white/10 hover:border-white/20 cursor-pointer transition-colors">
                    <div className="size-5 rounded-full border-2 border-white/10"></div>
                    <div className="flex-1">
                      <p className="font-bold text-white">Bank Transfer</p>
                      <p className="text-xs text-slate-500">Best for Enterprise volume</p>
                    </div>
                    <span className="material-symbols-outlined text-slate-500">account_balance</span>
                  </label>
                </div>
                <div className="pt-4 flex flex-col md:flex-row gap-4">
                  <button onClick={() => setView('checkout-shipping')} className="flex-1 h-14 border border-white/10 rounded-xl font-bold text-slate-400 hover:bg-white/5 transition-all">Back</button>
                  <button onClick={() => setView('checkout-review')} className="flex-[2] h-14 bg-primary rounded-xl font-bold text-white shadow-lg shadow-primary/20 hover:brightness-110 transition-all">Next: Review Order</button>
                </div>
              </div>
            </section>
          )}

          {isReview && (
            <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h1 className="text-3xl font-bold text-white">Review Order</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card rounded-xl p-6 border border-white/5">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Shipping To</h4>
                  <p className="font-bold text-white">Alex Sterling</p>
                  <p className="text-sm text-slate-500">1024 Silicon Valley Blvd</p>
                  <p className="text-sm text-slate-500">CA 94025, US</p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-white/5">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Payment</h4>
                  <p className="font-bold text-white">Visa ending in 4242</p>
                  <p className="text-sm text-slate-500">Expires 12/26</p>
                </div>
              </div>
              <button onClick={() => setView('confirmation')} className="w-full h-16 bg-primary rounded-2xl font-black text-lg text-white shadow-xl shadow-primary/30 hover:brightness-110 hover:-translate-y-1 transition-all">
                Place Secure Order
              </button>
            </section>
          )}
        </div>

        <aside className="w-full lg:w-[380px]">
          <div className="bg-card rounded-2xl border border-white/5 overflow-hidden sticky top-28">
            <div className="p-6 border-b border-white/5">
              <h3 className="font-bold text-lg text-white">Summary</h3>
            </div>
            <div className="p-6 space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="size-16 rounded-lg bg-background overflow-hidden border border-white/5">
                    <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">{item.name}</p>
                    <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                    <p className="text-sm font-bold text-primary mt-1">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Subtotal</span>
                  <span className="text-white">${cartTotal.toLocaleString()}.00</span>
                </div>
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Shipping</span>
                  <span className="text-green-400 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-xl font-black pt-4 border-t border-white/5 text-white">
                  <span>Total</span>
                  <span className="text-primary">${cartTotal.toLocaleString()}.00</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutView;
