
import React from 'react';
import { ViewType } from '../App';

interface HeaderProps {
  setView: (view: ViewType) => void;
  onOpenCart: () => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ setView, onOpenCart, cartCount }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-surface/80 backdrop-blur-md px-6 lg:px-20">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('home')}>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <span className="material-symbols-outlined text-3xl font-bold">memory</span>
            </div>
            <h1 className="text-xl font-black tracking-tighter text-white">PREMIUM TECH</h1>
          </div>
          <nav className="hidden items-center gap-8 lg:flex">
            <button onClick={() => setView('shop')} className="text-sm font-medium text-slate-400 transition-colors hover:text-primary">Workstations</button>
            <button onClick={() => setView('shop')} className="text-sm font-medium text-slate-400 transition-colors hover:text-primary">Components</button>
            <button onClick={() => setView('contact')} className="text-sm font-medium text-slate-400 transition-colors hover:text-primary">Enterprise</button>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end gap-6">
          <div className="relative hidden max-w-md flex-1 md:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 text-xl">search</span>
            <input 
              type="text" 
              placeholder="Search components..." 
              className="h-11 w-full rounded-lg border border-primary/20 bg-card px-10 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenCart}
              className="relative flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-white transition-all hover:brightness-110 active:scale-95"
            >
              <span className="material-symbols-outlined text-lg">shopping_cart</span>
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-black text-primary border-2 border-primary">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setView('dashboard')}
              className="flex h-11 w-11 items-center justify-center rounded-lg bg-card text-slate-300 transition-colors hover:bg-primary/20 hover:text-primary"
            >
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
