
import React from 'react';

const TrustBar: React.FC = () => {
  const features = [
    { icon: 'verified', label: 'PROFESSIONAL WARRANTY' },
    { icon: 'local_shipping', label: 'GLOBAL EXPEDITED SHIPPING' },
    { icon: 'support_agent', label: '24/7 TECHNICAL ADVISORY' },
    { icon: 'payments', label: 'SECURE FINANCING OPTIONS' }
  ];

  return (
    <section className="border-t border-white/5 bg-surface px-6 py-10 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-8 opacity-40 grayscale transition-all hover:opacity-80 hover:grayscale-0">
        {features.map((f, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-slate-100">{f.icon}</span>
            <span className="text-sm font-bold tracking-tight text-slate-100">{f.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBar;
