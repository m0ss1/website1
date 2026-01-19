
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden px-6 pt-12 pb-20 lg:px-20">
      <div className="absolute inset-0 circuit-overlay pointer-events-none"></div>
      <div className="mx-auto max-w-7xl">
        <div className="relative flex min-h-[580px] flex-col items-center justify-center rounded-2xl bg-card overflow-hidden border border-white/5">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-[100px]"></div>
          <div className="absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-primary/10 blur-[100px]"></div>
          
          <div className="grid w-full grid-cols-1 items-center gap-12 p-8 lg:grid-cols-2 lg:p-20">
            <div className="z-10 flex flex-col gap-8 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                <span className="material-symbols-outlined text-[14px]">bolt</span>
                Elite Hardware
              </div>
              <h2 className="text-5xl font-black leading-[1.1] text-white lg:text-7xl">
                Performance meets <br/>
                <span className="text-primary" style={{ textShadow: '0 0 15px rgba(109, 19, 236, 0.3)' }}>Professionalism</span>
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-slate-400">
                Architecting the future of high-end workstations. Experience unparalleled power with a refined, architectural aesthetic designed for creators.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="flex h-14 min-w-[180px] items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white transition-all hover:shadow-[0_0_20px_rgba(109,19,236,0.5)] active:scale-95">
                  Explore Collection
                </button>
                <button className="flex h-14 min-w-[180px] items-center justify-center rounded-lg border border-primary/30 bg-primary/5 px-8 text-base font-bold text-white transition-all hover:bg-primary/20">
                  Build Custom Rig
                </button>
              </div>
            </div>
            
            <div className="relative z-10 hidden lg:block">
              <div className="relative rounded-2xl border border-white/10 bg-slate-900/50 p-2 shadow-2xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=1200" 
                  alt="Modern Workstation" 
                  className="rounded-xl w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
