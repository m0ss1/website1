
import React from 'react';
import { ViewType } from '../App';

interface FooterProps {
  setView: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-background px-6 py-20 lg:px-20 border-t border-white/5">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-4">
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <span className="material-symbols-outlined text-xl font-bold">memory</span>
            </div>
            <h1 className="text-lg font-black tracking-tighter text-white">PREMIUM TECH</h1>
          </div>
          <p className="max-w-xs text-sm text-slate-400 leading-relaxed">
            The definitive destination for high-performance hardware. Engineered for precision, built for stability, and designed for professionals.
          </p>
        </div>

        <div>
          <h6 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Resources</h6>
          <ul className="flex flex-col gap-4 text-sm text-slate-500">
            {['System Configurator', 'Benchmark Data', 'Corporate Solutions', 'Technical Support'].map(link => (
              <li key={link}><a href="#" className="hover:text-primary transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h6 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Company</h6>
          <ul className="flex flex-col gap-4 text-sm text-slate-500">
            {['About Us', 'Showrooms', 'Careers', 'Privacy Policy'].map(link => (
              <li key={link}><a href="#" className="hover:text-primary transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-7xl border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-600">© 2024 PREMIUM TECH E-COMMERCE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6 text-slate-600 items-center">
          <button onClick={() => setView('admin')} className="text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-primary transition-colors">
            Admin Access
          </button>
          <div className="h-3 w-px bg-white/10"></div>
          <a href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-xl">brand_family</span></a>
          <a href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-xl">public</span></a>
          <a href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-xl">groups</span></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
