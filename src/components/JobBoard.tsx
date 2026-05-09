import React from 'react';
import { Job } from '../types';
import JobCard from './JobCard';
import { motion } from 'motion/react';

interface JobBoardProps {
  jobs: Job[];
  selectedJobId: string | null;
  onSelectJob: (id: string) => void;
  loading?: boolean;
}

export default function JobBoard({ jobs, selectedJobId, onSelectJob, loading }: JobBoardProps) {
  if (loading) {
    return (
      <div className="w-80 border-r border-brand-border bg-white flex flex-col p-4 gap-4">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="h-24 bg-slate-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="w-80 border-r border-brand-border bg-white flex flex-col overflow-hidden shrink-0">
      <div className="p-4 border-b border-brand-border bg-slate-50/50 flex items-center justify-between">
        <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">My Opportunities</p>
        <span className="text-[10px] font-mono text-slate-400">{jobs.length} tracked</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {jobs.length === 0 ? (
          <div className="p-8 text-center opacity-30 mt-12">
            <p className="text-xs uppercase tracking-widest font-mono">No opportunities found</p>
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job} 
              isSelected={selectedJobId === job.id} 
              onClick={() => onSelectJob(job.id)} 
            />
          ))
        )}
      </div>
    </div>
  );
}
