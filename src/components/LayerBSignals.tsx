import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, MessageSquare, ArrowUpRight } from 'lucide-react';

export default function LayerBSignals() {
  const targetCompanies = [
    { name: 'GridNext Energy', growth: 12.5, engagement: 0.82, relevance: 95 },
    { name: 'InfraEquity Partners', growth: 8.2, engagement: 0.65, relevance: 88 },
    { name: 'PolicyFront AI', growth: 15.1, engagement: 0.94, relevance: 92 },
    { name: 'CarbonScale Cap', growth: -2.1, engagement: 0.32, relevance: 75 },
    { name: 'GridModernize', growth: 5.4, engagement: 0.55, relevance: 81 },
    { name: 'EnergyStrat Sol', growth: 22.8, engagement: 0.88, relevance: 98 },
  ];

  return (
    <div className="p-12 max-w-5xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Market Pulse (Target Companies)</h2>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Real-time Growth & Sentiment Analysis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="card p-8 border-t-4 border-t-indigo-500">
           <div className="flex justify-between items-center mb-4">
             <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Market Sentiment</h3>
             <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-1 rounded">+12% Monthly Trend</span>
           </div>
           <p className="text-4xl font-bold text-slate-900">Bullish</p>
           <div className="mt-4 flex gap-1">
             {[1,2,3,4,5,6,7,8,9,10].map(i => (
               <div key={i} className={`h-1 flex-1 rounded-full ${i < 8 ? 'bg-indigo-500' : 'bg-slate-100'}`} />
             ))}
           </div>
        </div>

        <div className="card p-8">
           <div className="flex justify-between items-center mb-4">
             <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Pipeline Coverage</h3>
             <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-1 rounded">Target 20 Snapshot</span>
           </div>
           <div className="grid grid-cols-5 gap-2">
             {['BR', 'BK', 'MQ', 'KR', 'AP', 'GS', 'MS', 'EV', 'JP', 'C'].map((sym, i) => (
               <div key={i} className={`aspect-square rounded flex items-center justify-center text-[10px] font-bold ${i < 7 ? 'bg-indigo-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                 {sym}
               </div>
             ))}
           </div>
        </div>

        <div className="card p-8 bg-slate-900 text-white">
           <div className="text-[10px] text-indigo-400 font-mono mb-1 uppercase font-bold">LATEST OPPORTUNITY</div>
           <div className="text-xl font-bold">Director, Infra Finance</div>
           <div className="text-xs text-slate-400 mt-1">Apollo Global Management • NYC</div>
           <div className="mt-6 flex justify-between items-end">
             <span className="text-[10px] px-2 py-1 bg-white/10 rounded uppercase">Analysis Pending</span>
             <span className="text-[10px] text-slate-500 font-mono italic">Just listed</span>
           </div>
        </div>
      </div>

      <div className="card">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Strategic Sector Intel</h3>
          <input type="text" placeholder="Filter my targets..." className="text-[10px] px-3 py-1 border border-slate-200 rounded-full bg-slate-50 w-48 focus:outline-none focus:ring-1 focus:ring-indigo-500/20" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Organization</th>
                <th className="px-6 py-4">Talent Demand</th>
                <th className="px-6 py-4">Strategic Fit</th>
                <th className="px-6 py-4 text-right">T-Shape Match</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {targetCompanies.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                  <td className="px-6 py-6">
                    <div className="font-bold text-slate-800">{c.name}</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Energy Infrastructure</div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-32 score-bar">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(0, c.growth * 3)}%` }}
                          className={`score-fill ${c.growth > 0 ? "bg-indigo-500" : "bg-red-400"}`}
                        />
                      </div>
                      <span className={`text-xs font-mono font-bold ${c.growth > 0 ? 'text-indigo-600' : 'text-red-400'}`}>
                        {c.growth > 0 ? 'High' : 'Low'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6 font-mono text-xs text-slate-500">
                     {(c.engagement * 100).toFixed(0)}% <span className="opacity-40">alignment</span>
                  </td>
                  <td className="px-6 py-6 text-right">
                     <span className={`px-2 py-1 rounded text-[10px] font-bold font-mono ${c.relevance > 90 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                       {c.relevance}%
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
