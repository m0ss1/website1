
import React from 'react';

const Newsletter: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#1a0b35] px-6 py-20 lg:px-20 border-t border-white/5">
      <div className="absolute inset-0 circuit-overlay pointer-events-none opacity-5"></div>
      <div className="mx-auto max-w-3xl text-center relative z-10">
        <h3 className="mb-4 text-4xl font-black text-white">Stay Ahead of the Curve</h3>
        <p className="mb-10 text-lg text-slate-400">
          Join our inner circle to receive exclusive hardware updates, professional benchmarks, and limited-time offer access.
        </p>
        <form className="mx-auto flex max-w-lg flex-col gap-4 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-xl">mail</span>
            <input 
              type="email" 
              required
              placeholder="Enter your email address"
              className="h-14 w-full rounded-lg border border-primary/30 bg-background/50 px-12 text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
            />
          </div>
          <button className="flex h-14 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white transition-all hover:brightness-110 active:scale-95 shadow-lg shadow-primary/20">
            Subscribe
          </button>
        </form>
        <p className="mt-6 text-[10px] uppercase tracking-widest text-slate-500 font-bold">No spam. Only high-performance updates.</p>
      </div>
    </section>
  );
};

export default Newsletter;
