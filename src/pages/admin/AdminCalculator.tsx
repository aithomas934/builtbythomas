import React, { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { motion } from 'framer-motion';
import { 
  Calculator, Search, Mail, Clock, CheckCircle2, 
  Trash2, ExternalLink, Filter, Layout, Package, 
  ChevronRight, X, Archive, Building2 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function AdminCalculator() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedSub, setSelectedSub] = useState<any | null>(null);
  const [notes, setNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    fetchSubmissions();
  }, [filter]);

  const fetchSubmissions = async () => {
    setLoading(true);
    let query = supabase
      .from('calculator_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data, error } = await query;
    if (error) console.error(error);
    else setSubmissions(data || []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from('calculator_submissions')
      .update({ status })
      .eq('id', id);

    if (!error) {
      setSubmissions(submissions.map(s => s.id === id ? { ...s, status } : s));
      if (selectedSub?.id === id) setSelectedSub({ ...selectedSub, status });
    }
  };

  const saveNotes = async () => {
    if (!selectedSub) return;
    setSavingNotes(true);
    const { error } = await supabase
      .from('calculator_submissions')
      .update({ notes })
      .eq('id', selectedSub.id);
    
    if (!error) {
      setSubmissions(submissions.map(s => s.id === selectedSub.id ? { ...s, notes } : s));
      setSelectedSub({ ...selectedSub, notes });
    }
    setSavingNotes(false);
  };

  const deleteSubmission = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this submission?')) return;
    const { error } = await supabase.from('calculator_submissions').delete().eq('id', id);
    if (!error) {
      setSubmissions(submissions.filter(s => s.id !== id));
      setSelectedSub(null);
    }
  };

  useEffect(() => {
    if (selectedSub) setNotes(selectedSub.notes || '');
  }, [selectedSub?.id]);

  const filtered = submissions.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.company?.toLowerCase().includes(search.toLowerCase())
  );

  const statuses = [
    { id: 'new', label: 'New', color: 'text-primary bg-primary/10' },
    { id: 'contacted', label: 'Contacted', color: 'text-blue-400 bg-blue-400/10' },
    { id: 'in_progress', label: 'In Progress', color: 'text-orange-400 bg-orange-400/10' },
    { id: 'closed', label: 'Closed', color: 'text-green-400 bg-green-400/10' },
    { id: 'archived', label: 'Archived', color: 'text-white/20 bg-white/5' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass p-6 rounded-[2rem] border-white/5">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={cn(
              "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
              filter === 'all' ? "bg-white text-black shadow-lg" : "text-white/40 hover:text-white"
            )}
          >
            All
          </button>
          {statuses.map(s => (
            <button
              key={s.id}
              onClick={() => setFilter(s.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                filter === s.id ? "bg-primary text-white shadow-lg" : "text-white/40 hover:text-white"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company..."
            className="w-full pl-12 pr-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <div className="text-center py-20 text-white/20 italic">Loading submissions...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 glass rounded-3xl border-white/5 text-white/20 italic">No submissions found.</div>
          ) : (
            filtered.map(sub => (
              <motion.div
                key={sub.id}
                layoutId={sub.id}
                onClick={() => setSelectedSub(sub)}
                className={cn(
                  "glass p-6 rounded-3xl border-white/5 flex items-center justify-between group cursor-pointer transition-all hover:bg-white/[0.02]",
                  selectedSub?.id === sub.id && "border-primary/50 bg-primary/[0.02]"
                )}
              >
                <div className="flex items-center gap-6">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg transition-colors",
                    sub.status === 'new' ? "bg-primary text-white" : "bg-white/5 text-white/20"
                  )}>
                    {sub.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold flex items-center gap-2">
                      {sub.name}
                      {sub.status === 'new' && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </h4>
                    <p className="text-xs text-white/40">{sub.company || 'Private Lead'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                   <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Pack</p>
                    <p className="text-xs font-bold text-primary">{sub.suggested_package}</p>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Status</p>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border",
                      statuses.find(s => s.id === sub.status)?.color || "border-white/10 text-white/40"
                    )}>
                      {sub.status}
                    </span>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Received</p>
                    <p className="text-xs font-semibold text-white/60">
                      {new Date(sub.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <ChevronRight className={cn("w-5 h-5 text-white/20 transition-transform", selectedSub?.id === sub.id && "rotate-90 text-primary")} />
                </div>
              </motion.div>
            ))
          )}
        </div>

        <div className="relative">
          <div className="sticky top-32">
            {!selectedSub ? (
              <div className="glass p-10 rounded-[3rem] border-white/5 text-center py-32 h-[600px] flex flex-col items-center justify-center">
                <Calculator className="w-12 h-12 text-white/10 mb-6" />
                <p className="text-white/40 text-sm italic">Select a calculation record to view details</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass p-10 rounded-[3rem] border-primary/20 overflow-hidden h-[750px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-display font-bold mb-1 truncate max-w-[200px]">{selectedSub.name}</h3>
                    <div className="flex items-center gap-2">
                       <span className={cn(
                        "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border",
                        statuses.find(s => s.id === selectedSub.status)?.color || "border-white/10 text-white/40"
                      )}>
                        {selectedSub.status}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => setSelectedSub(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X className="w-5 h-5 text-white/40" />
                  </button>
                </div>

                <div className="space-y-6 flex-grow overflow-y-auto pr-2 scrollbar-hide">
                   <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Package</p>
                      <p className="text-xs font-bold text-primary">{selectedSub.suggested_package}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Timeline</p>
                      <p className="text-xs font-bold">{selectedSub.timeline}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Price Range</p>
                      <p className="text-xs font-bold text-green-400">{selectedSub.estimated_project_size}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Type</p>
                      <p className="text-xs font-bold">{selectedSub.project_type}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-white/60">
                      <Mail className="w-4 h-4 text-primary" />
                      <a href={`mailto:${selectedSub.email}`} className="text-xs hover:text-primary transition-colors">{selectedSub.email}</a>
                    </div>
                    {selectedSub.company && (
                      <div className="flex items-center gap-4 text-white/60">
                        <Building2 className="w-4 h-4 text-primary" />
                        <span className="text-xs font-bold truncate">{selectedSub.company}</span>
                      </div>
                    )}
                  </div>

                  {selectedSub.selected_functionality?.length > 0 && (
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-3">Requested Features</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedSub.selected_functionality.map((f: string) => (
                          <span key={f} className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[9px] text-primary">{f}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-3">User Concept</p>
                    <p className="text-xs leading-relaxed text-white/80 whitespace-pre-wrap">{selectedSub.message || 'No conceptual details provided.'}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Internal Notes</label>
                      <button 
                        onClick={saveNotes}
                        disabled={savingNotes || notes === (selectedSub.notes || '')}
                        className="text-[10px] font-bold text-primary hover:underline disabled:opacity-30"
                      >
                        {savingNotes ? 'Saving...' : 'Save Notes'}
                      </button>
                    </div>
                    <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add private notes about this lead..."
                      className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-xs min-h-[120px] resize-none"
                    />
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="col-span-2">
                      <label className="text-[8px] font-bold uppercase tracking-widest text-white/20 ml-2 mb-2 block">Update Status</label>
                      <div className="grid grid-cols-2 gap-2">
                         {statuses.filter(s => s.id !== 'archived').map(s => (
                           <button
                            key={s.id}
                            onClick={() => updateStatus(selectedSub.id, s.id)}
                            className={cn(
                              "py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all",
                              selectedSub.status === s.id ? "bg-primary border-primary text-white" : "border-white/5 text-white/40 hover:border-white/20"
                            )}
                           >
                             {s.label}
                           </button>
                         ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => updateStatus(selectedSub.id, 'archived')}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border transition-all text-[10px] font-bold uppercase tracking-widest",
                        selectedSub.status === 'archived' ? "bg-white/10 border-white/20 text-white" : "border-white/5 text-white/40 hover:border-white/20"
                      )}
                    >
                      <Archive className="w-4 h-4" />
                      Archive
                    </button>
                    <button 
                      onClick={() => deleteSubmission(selectedSub.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border border-white/5 hover:border-red-500/20 text-white/40 hover:text-red-500 transition-all text-[10px] font-bold uppercase tracking-widest"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

