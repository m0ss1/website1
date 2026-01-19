
import React from 'react';
import { ViewType } from '../App';

interface ConfirmationViewProps {
  setView: (view: ViewType) => void;
  cartTotal: number;
  cartItems: any[];
}

const ConfirmationView: React.FC<ConfirmationViewProps> = ({ setView, cartTotal, cartItems }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center text-center">
      <div className="size-24 bg-primary/20 rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(109,19,236,0.2)]">
        <span className="material-symbols-outlined text-primary text-6xl fill-1">check_circle</span>
      </div>
      <h1 className="text-5xl font-black text-white mb-4 tracking-tight">Order Successful</h1>
      <p className="text-slate-500 text-lg max-w-lg mb-12">
        Deployment initiated. Your high-performance hardware is being provisioned and will be shipped within 24 hours.
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-card border border-white/5 rounded-2xl p-8 text-left">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Order ID</p>
          <p className="text-2xl font-black text-white">#PREM-88293-X</p>
        </div>
        <div className="bg-card border border-white/5 rounded-2xl p-8 text-left">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Total Paid</p>
          <p className="text-2xl font-black text-white">${cartTotal.toLocaleString()}.00</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        <button onClick={() => setView('home')} className="h-14 px-10 bg-primary rounded-xl font-bold text-white shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all">
          Back to Store
        </button>
        <button onClick={() => setView('dashboard')} className="h-14 px-10 border border-white/10 rounded-xl font-bold text-slate-400 hover:bg-white/5 transition-all">
          View in Dashboard
        </button>
      </div>
    </div>
  );
};

export default ConfirmationView;
