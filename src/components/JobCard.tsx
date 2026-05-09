import React from 'react';
import { Job } from '../types';
import { clsx } from 'clsx';
import { Target, TrendingUp, AlertCircle } from 'lucide-react';

interface JobCardProps {
  job: Job;
  isSelected: boolean;
  onClick: () => void;
}

export default function JobCard({ job, isSelected, onClick }: JobCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-brand-primary text-white';
    return 'bg-slate-100 text-slate-700';
  };

  return (
    <button
      onClick={onClick}
      className={clsx(
        "w-full text-left p-4 rounded-xl transition-all border group relative",
        isSelected 
          ? "bg-indigo-50/50 border-brand-primary shadow-sm" 
          : "bg-white border-slate-200 hover:bg-slate-50"
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <span className={clsx(
          "text-[10px] font-bold font-mono uppercase tracking-widest px-2 py-0.5 rounded",
          isSelected ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-500"
        )}>
          {job.company}
        </span>
        <div className="flex items-center gap-1">
          <span className={clsx(
            "text-xs font-bold font-mono px-2 py-0.5 rounded",
            getScoreColor(job.scores.overall)
          )}>
            {job.scores.overall}
          </span>
        </div>
      </div>
      
      <h3 className="text-sm font-bold text-slate-800 leading-tight mb-3">
        {job.title}
      </h3>
      
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i} 
            className={clsx(
              "w-2 h-2 rounded-full",
              job.scores.overall / 20 >= i ? "bg-brand-primary" : "bg-slate-200"
            )}
          />
        ))}
      </div>
      
      {isSelected && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-primary rounded-l-full" />
      )}
    </button>
  );
}
