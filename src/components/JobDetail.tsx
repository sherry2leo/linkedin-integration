import React from 'react';
import { Job } from '../types';
import SpiderwebChart from './SpiderwebChart';
import { motion } from 'motion/react';
import { ExternalLink, Shield, Target, Zap, Activity, Cpu, Briefcase, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface JobDetailProps {
  job: Job;
}

export default function JobDetail({ job }: JobDetailProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-12 max-w-5xl mx-auto"
    >
      <div className="flex justify-between items-start mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <span className="text-xs font-bold text-brand-primary uppercase font-mono tracking-widest">
               {job.company}
             </span>
             <span className="w-1 h-1 bg-slate-300 rounded-full" />
             <span className="text-[10px] font-mono text-slate-400 uppercase">Analysis Complete</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">{job.title}</h2>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-2">{job.location}</span>
            {job.salaryRange && <span className="font-mono text-xs">{job.salaryRange}</span>}
            {job.url && (
              <a href={job.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">
                SOURCE LINK →
              </a>
            )}
          </div>
        </div>

        <div className="bg-slate-900 h-24 w-24 rounded-2xl flex flex-col items-center justify-center text-white shadow-xl">
          <span className="text-[8px] font-mono text-indigo-400 uppercase tracking-widest opacity-70">MATCH</span>
          <span className="text-3xl font-bold font-mono">{job.scores.overall}</span>
          <div className="w-8 h-1 bg-brand-accent mt-1 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 mb-16">
        {/* Layer D: Decision Maker */}
        <section className="col-span-12 lg:col-span-5 card p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Decision Matrix (Spiderweb)</h3>
            <span className="text-[10px] text-brand-primary font-bold bg-indigo-50 px-2 py-1 rounded">Scorecast Active</span>
          </div>
          <SpiderwebChart scores={job.scores} />
          
          <div className="mt-8 space-y-4">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-slate-600">Vertical Depth</span>
              <span className="font-mono text-brand-primary">{job.scores.verticalDepth}%</span>
            </div>
            <div className="score-bar">
               <div className="score-fill bg-brand-primary" style={{ width: `${job.scores.verticalDepth}%` }} />
            </div>

            <div className="flex justify-between text-xs font-medium">
              <span className="text-slate-600">Financial Complexity</span>
              <span className="font-mono text-brand-primary">{job.scores.financialComplexity}%</span>
            </div>
            <div className="score-bar">
               <div className="score-fill bg-brand-primary" style={{ width: `${job.scores.financialComplexity}%` }} />
            </div>
          </div>
        </section>

        {/* Analysis Section */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          <section className="card p-8 bg-slate-900 text-white">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Strategic Roadmap</h3>
              <span className="text-[10px] font-mono text-slate-500">AI PREP READY</span>
            </div>
            <div className="text-sm leading-relaxed text-slate-300">
              <ReactMarkdown>
                {job.analysis?.roleComparison || "Analyzing role dynamics..."}
              </ReactMarkdown>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-800 flex justify-between items-center">
               <p className="text-[10px] italic text-slate-400">Alignment: High priority for Amazon DCIF transition</p>
               <button className="text-xs font-bold text-indigo-400 hover:underline px-0">VIEW PREP GUIDE →</button>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-6">
            <div className="card p-6 border-dashed">
                <Target className="w-5 h-5 mb-4 text-brand-primary" />
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Primary Focus</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {job.analysis?.forceAssessment?.focalPoint}
                </p>
            </div>
            <div className="card p-6 border-dashed">
                <Shield className="w-5 h-5 mb-4 text-red-400" />
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Career Risks</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                   {job.analysis?.forceAssessment?.risks}
                </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-12">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-8">Role Alignment & Preparation</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4 col-span-2">
            <div className="card p-8 bg-slate-50">
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                   {job.analysis?.gapAnalysis}
                </p>
            </div>
          </div>
          
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-2xl border border-brand-border">
               <p className="text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-4">Roadmap Tasks</p>
               <div className="space-y-4">
                 {job.analysis?.preparationSteps.map((step, i) => (
                   <div key={i} className="flex gap-3 group items-start">
                     <div className="mt-1 w-4 h-4 rounded-full border-2 border-indigo-200 flex items-center justify-center shrink-0">
                       <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                     </div>
                     <p className="text-xs text-slate-600 font-medium">
                       {step}
                     </p>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="h-24" />
    </motion.div>
  );
}
