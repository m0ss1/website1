
import React from 'react';

const MarketplacePromo: React.FC = () => {
  return (
    <section className="px-6 py-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl bg-meli border border-white/10 shadow-2xl">
          <div className="absolute top-6 right-8 opacity-20">
            <span className="material-symbols-outlined text-8xl text-slate-900">handshake</span>
          </div>
          <div className="grid grid-cols-1 items-center gap-10 p-8 lg:grid-cols-2 lg:p-16">
            <div className="relative z-10">
              <div className="group relative rounded-xl border border-black/5 bg-white/10 p-2 backdrop-blur-sm">
                <img 
                  src="https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800" 
                  alt="GPU Hardware" 
                  className="h-[320px] w-full rounded-lg object-cover shadow-lg"
                />
                <div className="absolute -bottom-4 -left-4 rounded-lg bg-white p-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-600 fill-1">verified</span>
                    <span className="text-[10px] font-black tracking-tighter text-slate-800 uppercase">Mercado Líder Platinum</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="z-10 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-meli">
                  <span className="material-symbols-outlined text-lg">storefront</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">Nuestro Marketplace Oficial</span>
              </div>
              <h3 className="text-4xl font-black leading-tight text-slate-900 lg:text-5xl">
                Encontranos también en Mercado Libre
              </h3>
              <p className="max-w-md text-lg font-medium leading-relaxed text-slate-800/80">
                Aprovechá nuestras cuotas y envíos rápidos, pero recordá que comprando directamente en nuestra web obtenés un <span className="font-black text-slate-900 underline decoration-2">PRECIO PREFERENCIAL</span>.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <button className="flex h-14 min-w-[200px] items-center justify-center rounded-lg bg-slate-900 px-8 text-base font-bold text-white transition-all hover:bg-slate-800 active:scale-95">
                  Ver Publicaciones
                </button>
                <a href="#" className="text-sm font-bold text-slate-900 underline underline-offset-4 decoration-2 transition-colors hover:text-black">
                  Comprar en la web con descuento
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketplacePromo;
