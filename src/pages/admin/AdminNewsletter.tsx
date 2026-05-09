import React, { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { motion } from 'framer-motion';
import { 
  Download, Users, Mail, Search, ChevronRight, X, Trash2 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedSub, setSelectedSub] = useState<any | null>(null);
  const [notes, setNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    fetchSubscribers();
  }, [filter]);

  const fetchSubscribers = async () => {
    setLoading(true);
    let query = supabase
      .from('newsletter_subscribers')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data, error } = await query;
    if (error) console.error(error);
    else setSubscribers(data || []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from('newsletter_subscribers')
      .update({ status })
      .eq('id', id);

    if (!error) {
      setSubscribers(subscribers.map(s => s.id === id ? { ...s, status } : s));
      if (selectedSub?.id === id) setSelectedSub({ ...selectedSub, status });
    }
  };

  const saveNotes = async () => {
    if (!selectedSub) return;
    setSavingNotes(true);
    const { error } = await supabase
      .from('newsletter_subscribers')
      .update({ notes })
      .eq('id', selectedSub.id);
    
    if (!error) {
      setSubscribers(subscribers.map(s => s.id === selectedSub.id ? { ...s, notes } : s));
      setSelectedSub({ ...selectedSub, notes });
    }
    setSavingNotes(false);
  };

  const deleteSubscriber = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this subscriber?')) return;
    const { error } = await supabase.from('newsletter_subscribers').delete().eq('id', id);
    if (!error) {
      setSubscribers(subscribers.filter(s => s.id !== id));
      setSelectedSub(null);
    }
  };

  useEffect(() => {
    if (selectedSub) setNotes(selectedSub.notes || '');
  }, [selectedSub?.id]);

  const filtered = subscribers.filter(s => s.email.toLowerCase().includes(search.toLowerCase()));

  const exportToCSV = () => {
    const headers = ['Email', 'Source', 'Status', 'Date'];
    const rows = subscribers.map(s => [s.email, s.source, s.status, s.created_at]);
    let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.map(r => r.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "subscribers.csv");
    document.body.appendChild(link);
    link.click();
  };

  const statuses = [
    { id: 'subscribed', label: 'Subscribed', color: 'text-green-400 bg-green-400/10' },
    { id: 'unsubscribed', label: 'Unsubscribed', color: 'text-red-400 bg-red-400/10' },
    { id: 'archived', label: 'Archived', color: 'text-white/20 bg-white/5' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-display font-bold">Newsletter & Leads</h3>
          <p className="text-white/40 text-sm">Managing your internal lead list.</p>
        </div>
        <button 
          onClick={exportToCSV}
          className="px-6 py-3 glass rounded-xl border-white/5 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-white/5 transition-all text-white/60 hover:text-white"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-8 rounded-[2rem] border-white/5">
          <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Total Subscribers</div>
          <div className="text-3xl font-display font-bold">{subscribers.length}</div>
        </div>
        <div className="glass p-8 rounded-[2rem] border-white/5">
          <div className="text-[10px] font-bold uppercase tracking-widest text-green-400 mb-2">Active</div>
          <div className="text-3xl font-display font-bold">{subscribers.filter(s => s.status === 'subscribed').length}</div>
        </div>
        <div className="glass p-8 rounded-[2rem] border-white/5">
          <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-2">Source: Checklist</div>
          <div className="text-3xl font-display font-bold">{subscribers.filter(s => s.source.includes('Checklist')).length}</div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass p-6 rounded-[2rem] border-white/5">
        <div className="flex gap-2">
          {statuses.map(s => (
            <button
              key={s.id}
              onClick={() => setFilter(s.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                filter === s.id ? "bg-primary text-white" : "text-white/40 hover:text-white"
              )}
            >
              {s.label}
            </button>
          ))}
          <button
            onClick={() => setFilter('all')}
            className={cn(
              "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
              filter === 'all' ? "bg-white text-black" : "text-white/40 hover:text-white"
            )}
          >
            All
          </button>
        </div>
        <div className="relative w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search email..."
            className="w-full pl-12 pr-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <div className="py-20 text-center text-white/20 italic">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center glass rounded-3xl border-white/5 text-white/20 italic">No subscribers found.</div>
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
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{sub.email}</h4>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">via {sub.source}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Joined</p>
                    <p className="text-xs font-semibold text-white/60">{new Date(sub.created_at).toLocaleDateString()}</p>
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
                <Users className="w-12 h-12 text-white/10 mb-6" />
                <p className="text-white/40 text-sm italic">Select a subscriber to view details</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass p-10 rounded-[3rem] border-primary/20 overflow-hidden h-[750px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-xl font-display font-bold mb-1 truncate max-w-[200px]">{selectedSub.email}</h3>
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
                  <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Source</p>
                    <p className="text-sm font-bold">{selectedSub.source}</p>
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
                      placeholder="Add private notes about this subscriber..."
                      className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-xs min-h-[120px] resize-none"
                    />
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5">
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {statuses.map(s => (
                       <button
                        key={s.id}
                        onClick={() => updateStatus(selectedSub.id, s.id)}
                        className={cn(
                          "py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all",
                          selectedSub.status === s.id ? "bg-primary border-primary text-white" : "border-white/5 text-white/40"
                        )}
                       >
                         {s.label}
                       </button>
                    ))}
                  </div>
                  <button 
                    onClick={() => deleteSubscriber(selectedSub.id)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-white/5 hover:border-red-500/20 text-white/40 hover:text-red-500 transition-all text-[10px] font-bold uppercase tracking-widest"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove Completely
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

