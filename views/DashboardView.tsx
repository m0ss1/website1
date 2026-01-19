
import React from 'react';
import { ViewType } from '../App';

interface DashboardViewProps {
  setView: (view: ViewType) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ setView }) => {
  return (
    <div className="flex h-screen bg-background overflow-hidden animate-in fade-in duration-500">
      <aside className="w-72 bg-surface border-r border-white/5 flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12 cursor-pointer" onClick={() => setView('home')}>
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined text-3xl font-bold">memory</span>
            </div>
            <h1 className="text-xl font-black text-white">PREMIUM TECH</h1>
          </div>
          <nav className="space-y-2">
            {[
              { label: 'Overview', icon: 'dashboard', active: true },
              { label: 'Orders', icon: 'shopping_cart' },
              { label: 'Invoices', icon: 'description' },
              { label: 'Infrastructure', icon: 'cloud' },
              { label: 'Settings', icon: 'settings' }
            ].map(item => (
              <button key={item.label} className={`flex w-full items-center gap-4 px-4 py-3 rounded-xl transition-all ${item.active ? 'bg-primary text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}>
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-bold text-sm uppercase tracking-widest">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-white/5">
          <div className="bg-background p-4 rounded-xl border border-white/5 mb-4">
            <p className="text-[10px] font-bold text-primary uppercase mb-1">Corporate Profile</p>
            <p className="text-sm font-bold text-white truncate">Apex Cloud Systems</p>
          </div>
          <button onClick={() => setView('home')} className="flex w-full items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-bold text-sm uppercase">Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto custom-scrollbar p-12">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-white text-4xl font-black mb-2">System Overview</h2>
            <p className="text-slate-500">Monitor your professional hardware deployments.</p>
          </div>
          <button onClick={() => setView('shop')} className="bg-primary px-6 h-12 rounded-xl text-white font-bold flex items-center gap-2 hover:brightness-110 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-sm">add</span>
            New Deployment
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            { label: 'Active Rigs', val: '12 Units', icon: 'memory', color: 'text-primary' },
            { label: 'Pending Docs', val: '3 Invoices', icon: 'receipt_long', color: 'text-amber-500' },
            { label: 'Fleet Health', val: '99.9%', icon: 'monitor_heart', color: 'text-green-500' }
          ].map(stat => (
            <div key={stat.label} className="bg-card border border-white/5 rounded-2xl p-8 relative overflow-hidden group hover:border-primary/30 transition-all">
              <span className={`material-symbols-outlined absolute -right-4 -top-4 text-9xl ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity`}>{stat.icon}</span>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{stat.label}</p>
              <p className="text-3xl font-black text-white">{stat.val}</p>
            </div>
          ))}
        </div>

        <div className="bg-card border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-bold text-xl text-white">Latest Activity</h3>
            <button className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">View History</button>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { id: '#INV-9902', desc: 'Titan X-Gen Provisioning', date: 'Oct 24, 2023', status: 'Paid', amount: '$4,299' },
              { id: '#INV-9845', desc: 'GPU Cluster Maintenance', date: 'Oct 18, 2023', status: 'Paid', amount: '$12,850' },
              { id: '#INV-9721', desc: 'Custom Rig Build A-12', date: 'Oct 12, 2023', status: 'Pending', amount: '$2,100' }
            ].map(row => (
              <div key={row.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                <div className="flex gap-6 items-center">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-xl">description</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">{row.id}</p>
                    <p className="text-xs text-slate-500">{row.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white">{row.amount}</p>
                  <p className={`text-[10px] font-black uppercase ${row.status === 'Paid' ? 'text-green-500' : 'text-amber-500'}`}>{row.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardView;
