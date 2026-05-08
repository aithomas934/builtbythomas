import { motion } from 'framer-motion';
import { 
  Inbox, Scan, Calculator, FolderKanban, 
  FileText, TrendingUp, Users, ArrowUpRight 
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Link } from 'react-router-dom';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    leads: 0,
    scans: 0,
    calculator: 0,
    projects: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const [leads, scans, calcs, projects] = await Promise.all([
        supabase.from('contact_submissions').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('website_scan_requests').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('calculator_submissions').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('projects').select('id', { count: 'exact', head: true })
      ]);

      setStats({
        leads: leads.count || 0,
        scans: scans.count || 0,
        calculator: calcs.count || 0,
        projects: projects.count || 0
      });
      setLoading(false);
    };

    fetchStats();
  }, []);

  const statCards = [
    { name: 'New Leads', val: stats.leads, icon: Inbox, color: 'text-blue-400', bg: 'bg-blue-400/10', href: '/admin/leads' },
    { name: 'Scan Requests', val: stats.scans, icon: Scan, color: 'text-purple-400', bg: 'bg-purple-400/10', href: '/admin/scans' },
    { name: 'Calc Submissions', val: stats.calculator, icon: Calculator, color: 'text-orange-400', bg: 'bg-orange-400/10', href: '/admin/calculator' },
    { name: 'Total Projects', val: stats.projects, icon: FolderKanban, color: 'text-emerald-400', bg: 'bg-emerald-400/10', href: '/admin/projects' },
  ];

  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <motion.div
            key={card.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-8 rounded-3xl border-white/5 group hover:border-primary/30 transition-all cursor-pointer relative"
          >
            <Link to={card.href} className="absolute inset-0 z-10" />
            <div className="flex justify-between items-start mb-8">
              <div className={`w-12 h-12 rounded-2xl ${card.bg} flex items-center justify-center ${card.color}`}>
                <card.icon className="w-6 h-6" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-primary transition-colors" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">{card.name}</h3>
              <p className="text-4xl font-display font-bold leading-none">
                {loading ? '...' : card.val}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-10 rounded-[3rem] border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              Recent Activity
            </h3>
            <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-white transition-colors">Clear all</button>
          </div>
          <div className="space-y-6">
            <div className="text-center py-20">
              <FileText className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <p className="text-white/40 text-sm italic">Activity log is empty.</p>
            </div>
          </div>
        </div>

        <div className="glass p-10 rounded-[3rem] border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <Users className="w-5 h-5 text-primary" />
              Team overview
            </h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-6 glass border-white/5 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-lg">T</div>
                <div>
                  <p className="font-bold">Thomas Verhulst</p>
                  <p className="text-xs text-primary italic uppercase tracking-tighter">Owner / Lead dev</p>
                </div>
              </div>
              <div className="text-right">
                <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20">Active</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
