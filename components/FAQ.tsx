
import React from 'react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  return (
    <section className="bg-background px-6 py-24 lg:px-20 border-t border-white/5">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">Common Queries</p>
          <h3 className="text-4xl font-bold text-white">Frequently Asked Questions</h3>
        </div>
        
        <div className="flex flex-col gap-4">
          {FAQS.map((faq) => (
            <details key={faq.id} className="group rounded-xl border border-white/5 bg-card transition-all duration-300 open:border-primary/30">
              <summary className="flex cursor-pointer items-center justify-between p-6 text-lg font-bold text-white transition-colors group-hover:text-primary">
                {faq.question}
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
