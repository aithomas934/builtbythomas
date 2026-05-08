import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Inbox, Search, Mail, Building2, Calendar, FileText, CheckCircle2, ChevronRight, Archive, Trash2, X, Globe, Package } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function AdminLeads() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'contact' | 'scan' | 'calculator'>('contact');
  const [filter, setFilter] = useState('new');
  const [search, setSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState<any | null>(null);

  useEffect(() => {
    fetchLeads();
    setSelectedLead(null);
  }, [filter, activeTab]);

  const fetchLeads = async () => {
    setLoading(true);
    const tableName = 
      activeTab === 'contact' ? 'contact_submissions' : 
      activeTab === 'scan' ? 'website_scan_requests' : 
      'calculator_submissions';

    let query = supabase
      .from(tableName)
      .select('*')
      .order('created_at', { ascending: false });

    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data, error } = await query;
    if (error) console.error(error);
    else setLeads(data || []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    const tableName = 
      activeTab === 'contact' ? 'contact_submissions' : 
      activeTab === 'scan' ? 'website_scan_requests' : 
      'calculator_submissions';

    const { error } = await supabase
      .from(tableName)
      .update({ status })
      .eq('id', id);

    if (!error) {
      setLeads(leads.map(l => l.id === id ? { ...l, status } : l));
      if (selectedLead?.id === id) setSelectedLead({ ...selectedLead, status });
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    
    const tableName = 
      activeTab === 'contact' ? 'contact_submissions' : 
      activeTab === 'scan' ? 'website_scan_requests' : 
      'calculator_submissions';

    const { error } = await supabase.from(tableName).delete().eq('id', id);
    if (!error) {
      setLeads(leads.filter(l => l.id !== id));
      setSelectedLead(null);
    }
  };

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.email.toLowerCase().includes(search.toLowerCase()) ||
    l.company?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/5 pb-1">
        {[
          { id: 'contact', label: 'Contact Forms', icon: Mail },
          { id: 'scan', label: 'Scan Requests', icon: Search },
          { id: 'calculator', label: 'Calculations', icon: FileText }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "px-6 py-3 rounded-t-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-3 border-b-2",
              activeTab === tab.id ? "bg-primary/10 text-primary border-primary" : "text-white/40 border-transparent hover:text-white"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass p-6 rounded-[2rem] border-white/5">
        <div className="flex bg-white/5 p-1 rounded-xl">
          {['new', 'contacted', 'archived', 'all'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                filter === s ? "bg-primary text-white shadow-lg" : "text-white/40 hover:text-white"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads..."
            className="w-full pl-12 pr-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Leads Table */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <div className="text-center py-20 text-white/20 italic">Loading leads...</div>
          ) : filteredLeads.length === 0 ? (
            <div className="text-center py-20 glass rounded-3xl border-white/5 text-white/20 italic">No leads found.</div>
          ) : (
            filteredLeads.map(lead => (
              <motion.div
                key={lead.id}
                layoutId={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={cn(
                  "glass p-6 rounded-3xl border-white/5 flex items-center justify-between group cursor-pointer transition-all hover:bg-white/[0.02]",
                  selectedLead?.id === lead.id && "border-primary/50 bg-primary/[0.02]"
                )}
              >
                <div className="flex items-center gap-6">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg",
                    lead.status === 'new' ? "bg-primary/20 text-primary" : "bg-white/5 text-white/20"
                  )}>
                    {lead.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold flex items-center gap-2">
                      {lead.name}
                      {lead.status === 'new' && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </h4>
                    <p className="text-xs text-white/40 underline">{lead.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-1">
                      {activeTab === 'contact' ? 'Project Type' : activeTab === 'scan' ? 'Website' : 'Suggested Pkg'}
                    </p>
                    <p className="text-xs font-semibold text-white/60 truncate max-w-[150px]">
                      {activeTab === 'contact' ? lead.project_type : activeTab === 'scan' ? lead.website_url : lead.suggested_package}
                    </p>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Received</p>
                    <p className="text-xs font-semibold text-white/60">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <ChevronRight className={cn("w-5 h-5 text-white/20 transition-transform", selectedLead?.id === lead.id && "rotate-90 text-primary")} />
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Lead Details Drawer/Sidebar */}
        <div className="relative">
          <div className="sticky top-32">
            {!selectedLead ? (
              <div className="glass p-10 rounded-[3rem] border-white/5 text-center py-32 h-[600px] flex flex-col items-center justify-center">
                <Inbox className="w-12 h-12 text-white/10 mb-6" />
                <p className="text-white/40 text-sm italic">Select a lead to view details</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass p-10 rounded-[3rem] border-primary/20 overflow-hidden h-[700px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-display font-bold mb-1">{selectedLead.name}</h3>
                    <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
                      <div className={cn("w-1.5 h-1.5 rounded-full", selectedLead.status === 'new' ? 'bg-primary' : 'bg-white/40')} />
                      {selectedLead.status}
                    </div>
                  </div>
                  <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X className="w-5 h-5 text-white/40" />
                  </button>
                </div>

                <div className="space-y-6 flex-grow overflow-y-auto pr-2 custom-scrollbar">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-1">
                        {activeTab === 'contact' ? 'Project Type' : activeTab === 'scan' ? 'Plan' : 'Size'}
                      </p>
                      <p className="text-xs font-bold">{selectedLead.project_type || selectedLead.plan_interested || selectedLead.estimated_project_size || 'N/A'}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-1">Company</p>
                      <p className="text-xs font-bold">{selectedLead.company || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-white/60">
                      <Mail className="w-4 h-4 text-primary" />
                      <span className="text-xs">{selectedLead.email}</span>
                    </div>
                    {selectedLead.website_url && (
                      <div className="flex items-center gap-4 text-white/60">
                        <Globe className="w-4 h-4 text-primary" />
                        <a href={selectedLead.website_url.startsWith('http') ? selectedLead.website_url : `https://${selectedLead.website_url}`} target="_blank" rel="noreferrer" className="text-xs underline">{selectedLead.website_url}</a>
                      </div>
                    )}
                    {activeTab === 'calculator' ? (
                      <div className="flex items-center gap-4 text-white/60">
                        <Package className="w-4 h-4 text-primary" />
                        <span className="text-xs">{selectedLead.suggested_package} ({selectedLead.number_of_pages} pages)</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4 text-white/60">
                        <Building2 className="w-4 h-4 text-primary" />
                        <span className="text-xs">{selectedLead.business_type || 'Other'}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-bold uppercase text-white/20 mb-3">Vision / Message</p>
                    <p className="text-xs leading-relaxed text-white/80 whitespace-pre-wrap">{selectedLead.message}</p>
                  </div>

                  {selectedLead.selected_functionality?.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-3 ml-2">Requested Features</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedLead.selected_functionality.map((f: string) => (
                          <div key={f} className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] text-primary">{f}</div>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedLead.selected_features?.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase text-white/20 mb-3 ml-2">Requested Features</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedLead.selected_features.map((f: string) => (
                          <div key={f} className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] text-primary">{f}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => updateStatus(selectedLead.id, selectedLead.status === 'contacted' ? 'new' : 'contacted')}
                    className={cn(
                      "flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all",
                      selectedLead.status === 'contacted' ? "bg-white/5 text-white/40" : "bg-primary text-white"
                    )}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {selectedLead.status === 'contacted' ? 'Mark New' : 'Mark Contacted'}
                  </button>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => updateStatus(selectedLead.id, 'archived')}
                      className="flex-1 flex items-center justify-center py-3 rounded-2xl glass border-white/10 hover:border-white/30 transition-all text-white/40 hover:text-white"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteLead(selectedLead.id)}
                      className="flex-1 flex items-center justify-center py-3 rounded-2xl glass border-white/10 hover:border-red-500/20 transition-all text-white/40 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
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
