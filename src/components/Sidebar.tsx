import React from 'react';
import { Home, Database, BarChart3, Settings, Zap, Compass, Plus, Globe } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  jobCount: number;
  activeTab: string;
  onSelectTab: (tab: 'jobs' | 'signals') => void;
  onIngest: () => void;
}

export default function Sidebar({ jobCount, activeTab, onSelectTab, onIngest }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Overview', shortcut: 'A' },
    { id: 'jobs', icon: Database, label: 'My Pipeline', badge: jobCount, shortcut: 'B' },
    { id: 'signals', icon: Zap, label: 'Market Insights', shortcut: 'C' },
    { id: 'market', icon: Globe, label: 'Market Map', shortcut: 'D' },
  ];

  const tools = [
    { id: 'scout', icon: Search, label: 'Scout Bot' },
    { id: 'brief', icon: BookOpen, label: 'Brief Builder' },
  ];

  return (
    <aside className="w-64 bg-brand-secondary text-white flex flex-col h-full z-20">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-6 h-6 bg-brand-primary rounded-sm flex items-center justify-center">
            <Compass className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tighter uppercase">CIS PLATFORM</span>
        </div>
        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Career Intelligence System</p>

        <nav className="space-y-1 mt-10">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'jobs' || item.id === 'signals') {
                   onSelectTab(item.id);
                }
              }}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all group",
                activeTab === item.id 
                  ? "bg-brand-primary text-white" 
                  : "hover:bg-brand-secondary/50 hover:bg-slate-800 text-slate-300 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono opacity-50 w-4">{item.shortcut}</span>
                <item.icon className="w-4 h-4" />
                <span className="font-medium">{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded font-mono font-bold",
                  activeTab === item.id ? "bg-white/20 text-white" : "bg-slate-800 text-brand-accent"
                )}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <nav className="mt-12 space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-4 px-3">Pipeline Management</p>
          <button 
            onClick={onIngest}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm bg-brand-primary text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-900/20 font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Opportunity</span>
          </button>
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-400 flex items-center justify-center border border-white/20">
             <span className="text-xs font-bold text-indigo-900">DC</span>
          </div>
          <div>
            <p className="text-sm font-medium">D. Campbell</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Amazon DCIF Analyst</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

import { Search, BookOpen } from 'lucide-react';
