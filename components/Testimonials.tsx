
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-background px-6 py-20 lg:px-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">Success Stories</p>
          <h3 className="text-4xl font-bold text-white">What Our Clients Say</h3>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="flex flex-col gap-6 rounded-2xl border border-white/5 bg-card p-8 transition-all hover:border-primary/20 hover:shadow-[0_0_25px_-5px_rgba(109,19,236,0.2)]">
              <div className="flex gap-1 text-primary">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined fill-1">star</span>
                ))}
              </div>
              <p className="italic leading-relaxed text-slate-400">"{t.quote}"</p>
              <div className="mt-auto flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-white">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
