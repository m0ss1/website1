
import React from 'react';
import { CATEGORIES } from '../constants';

const Categories: React.FC = () => {
  return (
    <section className="bg-background px-6 py-20 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">Browse Ecosystem</p>
            <h3 className="text-3xl font-bold text-white">Category Selection</h3>
          </div>
          <div className="h-[1px] flex-1 bg-white/5 mx-12 hidden md:block"></div>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat.id} 
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-card p-8 transition-all hover:border-primary/30 hover:shadow-[0_0_25px_-5px_rgba(109,19,236,0.4)]"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 transition-opacity group-hover:opacity-40">
                <span className="material-symbols-outlined text-6xl">{cat.icon}</span>
              </div>
              <h4 className="mb-2 text-xl font-bold text-white">{cat.title}</h4>
              <p className="mb-6 text-sm text-slate-400">{cat.description}</p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-transform group-hover:translate-x-2">
                View Lineup <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
