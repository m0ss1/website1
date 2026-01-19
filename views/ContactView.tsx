
import React from 'react';
import { ViewType } from '../App';

interface ContactViewProps {
  setView: (view: ViewType) => void;
}

const ContactView: React.FC<ContactViewProps> = ({ setView }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
        <div className="max-w-2xl">
          <p className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-3">Enterprise Relations</p>
          <h1 className="text-white text-5xl font-black leading-tight">Contact for Business</h1>
          <p className="text-slate-500 text-lg leading-relaxed mt-4">Scale your infrastructure with expert guidance. Connect with our architects to design your fleet.</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg h-12 px-6 bg-card text-white text-sm font-bold border border-white/5 hover:bg-white/5 transition-all">
          <span className="material-symbols-outlined text-sm">public</span>
          <span>View Global Offices</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col gap-10">
          <section>
            <h2 className="text-white text-2xl font-bold mb-6">Inquiry Channels</h2>
            <div className="rounded-xl border border-white/5 bg-card overflow-hidden">
              <div className="grid grid-cols-[140px_1fr] gap-4 p-6 border-b border-white/5">
                <p className="text-primary text-xs font-bold uppercase tracking-widest">Headquarters</p>
                <p className="text-slate-400 text-sm">123 Tech Plaza, Suite 400<br/>Silicon Valley, CA 94043</p>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-4 p-6">
                <p className="text-primary text-xs font-bold uppercase tracking-widest">Enterprise</p>
                <p className="text-slate-400 text-sm">enterprise@premiumtech.pro</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-white text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">verified</span>
              Verified Partners
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-card border border-white/5 p-6 rounded-xl hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary text-4xl mb-4">workspace_premium</span>
                <h3 className="text-white font-bold text-sm mb-1">Elite NVIDIA Partner</h3>
                <p className="text-xs text-slate-500">Certified deployment of high-performance GPU clusters.</p>
              </div>
              <div className="bg-card border border-white/5 p-6 rounded-xl hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary text-4xl mb-4">support_agent</span>
                <h3 className="text-white font-bold text-sm mb-1">Priority 24/7</h3>
                <p className="text-xs text-slate-500">Dedicated assistance for mission-critical systems.</p>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-card rounded-2xl p-10 border border-white/5 shadow-2xl relative overflow-hidden">
            <span className="material-symbols-outlined absolute top-4 right-4 text-9xl text-white opacity-[0.02] pointer-events-none">contact_mail</span>
            <div className="mb-8">
              <h2 className="text-white text-3xl font-bold mb-2">Project Brief</h2>
              <p className="text-slate-500 text-sm">Our architects typically respond within 4 business hours.</p>
            </div>
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Full Name</label>
                  <input className="bg-background border border-white/10 rounded-lg h-12 px-4 text-white focus:border-primary outline-none" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Work Email</label>
                  <input className="bg-background border border-white/10 rounded-lg h-12 px-4 text-white focus:border-primary outline-none" placeholder="john@company.pro" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase text-slate-500">Requirements</label>
                <textarea className="bg-background border border-white/10 rounded-lg p-4 text-white focus:border-primary outline-none h-32 resize-none" placeholder="Tell us about your infrastructure needs..."></textarea>
              </div>
              <button className="w-full bg-primary h-14 rounded-xl font-bold text-white shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2">
                Send Inquiry
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactView;
