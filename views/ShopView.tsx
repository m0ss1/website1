
import React, { useEffect, useState } from 'react';
import { ViewType } from '../App';
import { supabase } from '../lib/supabase';
import { Product } from '../types';

interface ShopViewProps {
  setView: (view: ViewType) => void;
  addToCart: (product: any) => void;
}

const ShopView: React.FC<ShopViewProps> = ({ setView, addToCart }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data } = await supabase.from('products').select('*');
    if (data) {
      setProducts(data);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-500 mb-8">
        <button onClick={() => setView('home')} className="hover:text-primary transition-colors">Home</button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-white font-bold">Shop Inventory</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <aside className="w-full lg:w-72 shrink-0 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-white tracking-tight">Filters</h3>
            <button className="text-xs text-primary hover:underline">Clear all</button>
          </div>

          <div className="rounded-xl border border-white/5 bg-card p-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Categories</h4>
            <div className="space-y-3">
              {['Workstations', 'Processors', 'Graphics Cards', 'Memory'].map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="rounded border-white/10 bg-background text-primary focus:ring-primary" />
                  <span className="text-sm text-slate-400 group-hover:text-white transition-colors">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/5 bg-card p-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Price Range</h4>
            <div className="px-2 pt-4 pb-2">
              <div className="h-1 w-full bg-white/10 rounded-full relative">
                <div className="absolute left-[10%] right-[30%] h-full bg-primary rounded-full"></div>
                <div className="absolute left-[10%] -top-1.5 size-4 rounded-full bg-white border-2 border-primary"></div>
                <div className="absolute right-[30%] -top-1.5 size-4 rounded-full bg-white border-2 border-primary"></div>
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-500 uppercase">
                <span>$0</span>
                <span>$5,000+</span>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-white">All Components</h1>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Sort:</span>
              <select className="bg-card border-white/5 text-sm rounded-lg px-3 py-1.5 text-slate-300 focus:ring-primary">
                <option>Performance</option>
                <option>Price: Low-High</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="rounded-xl border border-white/5 bg-card h-96 animate-pulse">
                  <div className="h-1/2 bg-white/5 rounded-t-xl" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 w-3/4 bg-white/5 rounded" />
                    <div className="h-4 w-1/2 bg-white/5 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...products].map((p, idx) => (
                <div key={`${p.id}-${idx}`} className="group flex flex-col rounded-xl border border-white/5 bg-card overflow-hidden hover:border-primary/30 transition-all">
                  <div className="relative aspect-video overflow-hidden cursor-pointer" onClick={() => setView('product')}>
                    <img src={p.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" alt={p.name} />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2">{p.name}</h3>
                    <div className="flex gap-2 mb-6">
                      {p.specs && p.specs.map((s) => (
                        <span key={s.label} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-500 font-bold">{s.label}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-black text-white">${p.price.toLocaleString()}</span>
                      <button
                        onClick={() => addToCart(p)}
                        className="size-10 bg-primary rounded-lg text-white flex items-center justify-center hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20"
                      >
                        <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {products.length === 0 && (
                <div className="col-span-full text-center py-20 text-slate-500">
                  <p>No products found. Please check back later or set up the backend.</p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ShopView;
