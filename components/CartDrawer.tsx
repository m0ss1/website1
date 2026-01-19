
import React from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: any[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  total: number;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, total, onCheckout }) => {
  if (!isOpen) return null;

  const freeShippingGoal = 3000;
  const progress = Math.min(100, (total / freeShippingGoal) * 100);
  const remaining = Math.max(0, freeShippingGoal - total);

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-background border-l border-white/10 z-[70] flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-white/5 bg-background/80 sticky top-0 z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold tracking-tight text-white">Your Cart</h1>
              <p className="text-primary/60 text-sm">{items.length} Items ready for deployment</p>
            </div>
            <button 
              onClick={onClose}
              className="size-10 flex items-center justify-center rounded-full bg-card hover:bg-primary/20 transition-colors"
            >
              <span className="material-symbols-outlined text-white">close</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 p-4 bg-primary/5 rounded-xl border border-primary/20">
            <div className="flex justify-between items-end">
              <p className="text-white text-sm font-medium">Free Shipping Goal</p>
              <p className="text-primary text-xs font-bold">${remaining.toLocaleString()} left</p>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full shadow-[0_0_15px_rgba(109,19,236,0.5)] transition-all duration-500" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-primary/60 text-[10px] uppercase tracking-wider font-semibold">Unlock priority handling</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
              <span className="material-symbols-outlined text-6xl opacity-20">shopping_basket</span>
              <p className="font-medium uppercase tracking-widest text-xs">Your cart is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="group flex items-center gap-4 bg-card p-3 rounded-xl border border-white/5 hover:border-primary/40 transition-all duration-300">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="rounded-lg size-20 shrink-0 object-cover bg-surface"
                />
                <div className="flex flex-col flex-1 justify-center min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="text-white text-base font-semibold truncate pr-2">{item.name}</p>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </div>
                  <p className="text-primary/80 text-sm mt-1">${item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-3 px-2 py-1 rounded-lg border border-primary/30 bg-background">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="material-symbols-outlined text-sm text-primary hover:text-white transition-colors"
                      >remove</button>
                      <span className="text-xs font-bold w-4 text-center text-white">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="material-symbols-outlined text-sm text-primary hover:text-white transition-colors"
                      >add</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-white/5 bg-background">
          <div className="flex flex-col gap-2 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm">Subtotal</span>
              <span className="text-white font-medium">${total.toLocaleString()}.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm">Est. Shipping</span>
              <span className="text-green-400 font-medium text-sm">Calculated at Checkout</span>
            </div>
            <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5">
              <span className="text-white font-bold text-lg">Total</span>
              <span className="text-white font-bold text-xl">${total.toLocaleString()}.00</span>
            </div>
          </div>
          <button 
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(109,19,236,0.3)] transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:grayscale"
          >
            <span>Proceed to Checkout</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <p 
            onClick={onClose}
            className="text-center mt-4 text-slate-500 text-xs font-medium hover:text-white cursor-pointer transition-colors uppercase tracking-widest"
          >
            Continue Shopping
          </p>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
