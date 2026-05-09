import React, { useState, useEffect } from 'react';
import { Job } from './types';
import Sidebar from './components/Sidebar';
import JobBoard from './components/JobBoard';
import JobDetail from './components/JobDetail';
import IngestionModal from './components/IngestionModal';
import LayerBSignals from './components/LayerBSignals';
import { LayoutGrid, Plus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [isIngesting, setIsIngesting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'jobs' | 'signals'>('jobs');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      setJobs(data);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false);
    }
  };

  const addJob = async (job: Job) => {
    setJobs(prev => [job, ...prev]);
    setSelectedJobId(job.id);
  };

  const selectedJob = jobs.find(j => j.id === selectedJobId);

  return (
    <div className="flex h-screen overflow-hidden bg-brand-bg font-sans">
      <Sidebar 
        jobCount={jobs.length} 
        activeTab={activeTab}
        onSelectTab={(tab: any) => setActiveTab(tab)}
        onIngest={() => setIsIngesting(true)}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 border-b border-brand-border bg-white flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div> 
              Job Monitoring Active
            </span>
            <span className="w-px h-4 bg-slate-200"></span>
            <span className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest">
               Strategic Engine: <span className="text-brand-primary font-mono ml-1">Analysis Mode</span>
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search my career tracks..." 
                className="pl-10 pr-4 py-1.5 bg-slate-100 border-none rounded-full text-xs focus:ring-1 focus:ring-brand-primary/30 w-64 transition-all"
              />
            </div>
            <button 
              onClick={() => setIsIngesting(true)}
              className="bg-brand-primary text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-brand-accent transition-all shadow-sm"
            >
              ADD OPPORTUNITY
            </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden bg-slate-50">
          {activeTab === 'jobs' ? (
            <>
              {/* List View */}
              <JobBoard 
                jobs={jobs} 
                selectedJobId={selectedJobId} 
                onSelectJob={setSelectedJobId} 
                loading={loading}
              />

              {/* detail View */}
              <div className="flex-1 bg-white overflow-y-auto">
                <AnimatePresence mode="wait">
                  {selectedJob ? (
                    <JobDetail key={selectedJob.id} job={selectedJob} />
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-full flex flex-col items-center justify-center text-center p-12"
                    >
                      <LayoutGrid className="w-12 h-12 mb-4 opacity-10" />
                      <h2 className="text-xl font-medium opacity-20">Select a sequence to begin analysis</h2>
                      <p className="text-xs opacity-30 mt-2 max-w-xs uppercase tracking-widest font-mono">
                        Awaiting Layer A telemetry input
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="flex-1 bg-white overflow-y-auto">
              <LayerBSignals />
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {isIngesting && (
          <IngestionModal 
            onClose={() => setIsIngesting(false)} 
            onSuccess={addJob} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
