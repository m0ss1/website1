
import React, { useState } from 'react';
import { ViewType } from '../App';
import { PRODUCTS } from '../constants';

interface ProductViewProps {
  setView: (view: ViewType) => void;
  addToCart: (product: any) => void;
}

const ProductView: React.FC<ProductViewProps> = ({ setView, addToCart }) => {
  const [activeImg, setActiveImg] = useState(0);
  const product = PRODUCTS[0];
  const images = [
    product.image,
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1200'
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12">
      <nav className="flex items-center gap-2 mb-8 text-sm font-medium text-slate-500">
        <button onClick={() => setView('home')} className="hover:text-primary">Home</button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <button onClick={() => setView('shop')} className="hover:text-primary">Components</button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-white">Titan X-Gen GPU</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-card border border-white/5 relative group">
            <img src={images[activeImg]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Product" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImg(i)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-primary' : 'border-transparent opacity-50 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt={`Thumb ${i}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">Elite Series</span>
              <span className="px-3 py-1 bg-white/5 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-full">In Stock</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight text-white mb-4">Titan X-Gen Performance GPU</h1>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5 text-primary">
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined">star_half</span>
                <span className="text-sm font-bold text-white ml-2">4.9 (128 Reviews)</span>
              </div>
            </div>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="text-5xl font-black text-white">$1,499.00</span>
            <span className="text-lg text-slate-500 line-through">$1,699.00</span>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">System Specs</p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
                <span className="material-symbols-outlined text-primary text-sm">memory</span>
                <span className="text-sm font-bold text-white">24GB GDDR6X</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
                <span className="material-symbols-outlined text-primary text-sm">speed</span>
                <span className="text-sm font-bold text-white">2.5 GHz Boost</span>
              </div>
            </div>
          </div>

          <p className="text-slate-400 leading-relaxed text-lg">
            Engineered for mission-critical reliability and extreme graphical throughput. The Titan X-Gen features architectural-grade cooling and precision-machined heatsinks.
          </p>

          <div className="flex flex-col gap-4 pt-4">
            <button 
              onClick={() => addToCart(product)}
              className="w-full bg-primary h-14 rounded-full flex items-center justify-center gap-3 text-white font-black uppercase tracking-widest text-sm hover:brightness-110 shadow-[0_0_30px_rgba(109,19,236,0.4)] transition-all"
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              Add to Rig
            </button>
            <button className="w-full border border-white/10 hover:bg-white/5 h-14 rounded-full flex items-center justify-center gap-3 font-bold text-sm transition-all text-white">
              <span className="material-symbols-outlined text-primary">bolt</span>
              Customize Specs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;
