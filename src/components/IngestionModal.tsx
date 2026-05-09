import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Send, Loader2, Link2, FileText, Sparkles } from 'lucide-react';
import { analyzeJob } from '../services/geminiService';
import { Job } from '../types';

interface IngestionModalProps {
  onClose: () => void;
  onSuccess: (job: Job) => void;
}

export default function IngestionModal({ onClose, onSuccess }: IngestionModalProps) {
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleIngest = async () => {
    const input = url ? `SOURCE URL: ${url}\n\nDESCRIPTION:\n${content}` : content;
    if (!input.trim()) return;
    
    setAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeJob(input);
      
      const newJob: Job = {
        id: Date.now().toString(),
        title: result.title,
        company: result.company,
        location: result.location,
        description: content,
        url: url,
        status: 'pending',
        scores: result.scores,
        analysis: result.analysis,
        createdAt: new Date().toISOString()
      };

      // Save to backend
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJob)
      });

      if (!res.ok) throw new Error("Failed to save opportunity");

      onSuccess(newJob);
      onClose();
    } catch (err) {
      console.error(err);
      setError("AI Analysis failed. Please paste the job description manually for best results.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-brand-secondary/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl relative overflow-hidden"
      >
        <div className="p-8 pb-4 flex justify-between items-center border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-none text-slate-800">Add Opportunity</h3>
              <p className="text-[10px] font-mono text-slate-400 mt-1 uppercase tracking-widest font-bold">New Role Assessment</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 opacity-40 hover:opacity-100" />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Job Link</label>
              <span className="text-[9px] text-indigo-600 font-bold">AUTO-SCAN ACTIVE</span>
            </div>
            <div className="relative">
              <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
              <input 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste LinkedIn URL..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary/30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Role Details / Paste Description</label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 w-4 h-4 opacity-40" />
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={8}
                placeholder="Paste job description here for strategic gap analysis..."
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary/30 resize-none"
              />
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-xs rounded-xl flex items-center gap-3">
              <X className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="pt-4 text-center">
             <button 
               onClick={handleIngest}
               disabled={analyzing || (!content.trim() && !url.trim())}
               className="w-full py-4 bg-brand-primary text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-brand-accent transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed group"
             >
               {analyzing ? (
                 <>
                   <Loader2 className="w-4 h-4 animate-spin" />
                   Reviewing Alignment...
                 </>
               ) : (
                 <>
                   <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
                   Scan & Map to Pipeline
                 </>
               )}
             </button>
             <p className="text-[9px] opacity-40 mt-4 font-mono uppercase font-bold">
               Powered by Gemini 1.5 PRO • Strategic Assessment Engine
             </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

import { Zap } from 'lucide-react';
