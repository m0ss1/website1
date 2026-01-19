
import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';

interface FeaturedProductsProps {
  addToCart: (product: any) => void;
  onGoToProduct: () => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ addToCart, onGoToProduct }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchFeatured();
  }, []);

  const fetchFeatured = async () => {
    // Just fetch first 4 products for now as featured
    const { data } = await supabase.from('products').select('*').limit(4);
    if (data && data.length > 0) {
      setProducts(data);
    }
  };

  if (products.length === 0) return null; // Hide if no products/loading

  return (
    <section className="relative px-6 py-20 lg:px-20">
      <div className="absolute inset-0 circuit-overlay pointer-events-none"></div>
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">In Demand</p>
            <h3 className="text-3xl font-bold text-white">Featured Products</h3>
          </div>
          <button className="text-sm font-bold text-slate-400 transition-colors hover:text-primary underline underline-offset-8 decoration-primary/30">
            View All Inventory
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col rounded-xl border border-white/5 bg-card transition-all hover:bg-slate-800/50">
              <div className="relative overflow-hidden rounded-t-xl cursor-pointer" onClick={onGoToProduct}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.badge && (
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${product.badge === 'PRO' ? 'bg-primary text-white' : 'bg-amber-500 text-black'
                      }`}>
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h5 className="mb-2 text-lg font-bold text-white group-hover:text-primary transition-colors cursor-pointer" onClick={onGoToProduct}>
                  {product.name}
                </h5>
                <div className="mb-6 flex flex-wrap gap-2">
                  {product.specs && product.specs.map((spec, i) => (
                    <span key={i} className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-1 text-[10px] font-medium text-slate-400">
                      <span className="material-symbols-outlined text-[12px]">{spec.icon}</span>
                      {spec.label}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xl font-black text-white">${product.price.toLocaleString()}</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white transition-all hover:brightness-110 active:scale-90"
                  >
                    <span className="material-symbols-outlined">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
