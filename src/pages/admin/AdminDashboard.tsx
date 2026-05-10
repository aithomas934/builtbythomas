import { motion } from 'framer-motion';
import { 
  Inbox, Scan, Calculator, FolderKanban, 
  FileText, TrendingUp, Users, ArrowUpRight,
  Plus, Layout, Settings, Image as ImageIcon,
  Globe, Calendar, MessageSquare, Briefcase
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    leads: 0,
    scans: 0,
    calculator: 0,
    bookings: 0,
    pages: 0,
    projects: { published: 0, draft: 0 },
    blog: { published: 0, draft: 0 },
    services: { published: 0, draft: 0 }
  });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      const [
        leads, 
        scans, 
        calcs, 
        bookings,
        pages,
        projects,
        blog,
        services,
        recentLeads,
        recentProjects,
        recentBlog
      ] = await Promise.all([
        supabase.from('contact_submissions').select('id', { count: 'exact', head: true }),
        supabase.from('website_scan_requests').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('calculator_submissions').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('booking_requests').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('pages').select('id', { count: 'exact', head: true }),
        supabase.from('projects').select('status'),
        supabase.from('blog_posts').select('status'),
        supabase.from('services').select('status'),
        supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }).limit(3),
        supabase.from('projects').select('*').order('created_at', { ascending: false }).limit(2),
        supabase.from('blog_posts').select('*').order('created_at', { ascending: false }).limit(2)
      ]);

      const projectStats = {
        published: projects.data?.filter(p => p.status === 'published').length || 0,
        draft: projects.data?.filter(p => p.status === 'draft').length || 0
      };

      const blogStats = {
        published: blog.data?.filter(b => b.status === 'published').length || 0,
        draft: blog.data?.filter(b => b.status === 'draft').length || 0
      };

      const serviceStats = {
        published: services.data?.filter(s => s.status === 'published').length || 0,
        draft: services.data?.filter(s => s.status === 'draft').length || 0
      };

      setStats({
        leads: leads.count || 0,
        scans: scans.count || 0,
        calculator: calcs.count || 0,
        bookings: bookings.count || 0,
        pages: pages.count || 0,
        projects: projectStats,
        blog: blogStats,
        services: serviceStats
      });

      // Mix activities
      const activities = [
        ...(recentLeads.data || []).map(l => ({ id: `l-${l.id}`, type: 'lead', title: `New Lead: ${l.name}`, date: l.created_at, icon: Inbox })),
        ...(recentProjects.data || []).map(p => ({ id: `p-${p.id}`, type: 'project', title: `Project: ${p.title}`, date: p.created_at, icon: FolderKanban })),
        ...(recentBlog.data || []).map(b => ({ id: `b-${b.id}`, type: 'blog', title: `Blog: ${b.title}`, date: b.created_at, icon: FileText })),
      ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

      setRecentActivity(activities);
      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  const leadCards = [
    { name: 'Submissions', val: stats.leads, icon: Inbox, color: 'text-blue-400', bg: 'bg-blue-400/10', href: '/admin/leads', desc: 'Total contact forms' },
    { name: 'New Bookings', val: stats.bookings, icon: Calendar, color: 'text-emerald-400', bg: 'bg-emerald-400/10', href: '/admin/bookings', desc: 'Discovery call requests' },
    { name: 'Scan Requests', val: stats.scans, icon: Scan, color: 'text-purple-400', bg: 'bg-purple-400/10', href: '/admin/scans', desc: 'Pending audits' },
    { name: 'Calc Leads', val: stats.calculator, icon: Calculator, color: 'text-orange-400', bg: 'bg-orange-400/10', href: '/admin/calculator', desc: 'Pending qualifiers' },
  ];

  const contentStats = [
    { name: 'Projects', published: stats.projects.published, draft: stats.projects.draft, icon: FolderKanban, href: '/admin/projects' },
    { name: 'Insights', published: stats.blog.published, draft: stats.blog.draft, icon: FileText, href: '/admin/blog' },
    { name: 'Services', published: stats.services.published, draft: stats.services.draft, icon: Briefcase, href: '/admin/services' },
    { name: 'CMS Pages', published: stats.pages, draft: 0, icon: Layout, href: '/admin/pages' },
  ];

  const quickActions = [
    { label: 'Add Project', icon: Plus, href: '/admin/projects?action=new', color: 'text-emerald-400' },
    { label: 'Add Service', icon: Briefcase, href: '/admin/services?action=new', color: 'text-blue-400' },
    { label: 'New Post', icon: FileText, href: '/admin/blog?action=new', color: 'text-purple-400' },
    { label: 'Media Lab', icon: ImageIcon, href: '/admin/uploads', color: 'text-orange-400' },
    { label: 'Launch Site', icon: Globe, href: '/', color: 'text-white/60', external: true },
    { label: 'Settings', icon: Settings, href: '/admin/settings', color: 'text-white/60' },
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Welcome back, Thomas</h1>
          <p className="text-white/40 text-sm">Here's what's happening with your agency today.</p>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {leadCards.map((card, idx) => (
          <motion.div
            key={card.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-8 rounded-[2.5rem] border-white/5 group hover:border-primary/30 transition-all relative"
          >
            <Link to={card.href} className="absolute inset-0 z-10" />
            <div className="flex justify-between items-start mb-6">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", card.bg, card.color)}>
                <card.icon className="w-6 h-6" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/10 group-hover:text-primary transition-colors" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/20 mb-1">{card.name}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-display font-bold">{loading ? '...' : card.val}</span>
                {card.val > 0 && <span className="text-[10px] font-bold text-primary uppercase">Active</span>}
              </div>
              <p className="text-[10px] text-white/40 mt-3 font-medium">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-10 rounded-[3rem] border-white/5">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <Layout className="w-5 h-5 text-primary" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.href}
                  target={action.external ? "_blank" : undefined}
                  className="flex flex-col items-center justify-center p-6 glass border-white/5 rounded-3xl hover:border-primary/20 hover:bg-white/[0.02] transition-all group"
                >
                  <div className={cn("w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform", action.color)}>
                    <action.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Content Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contentStats.map((stat, idx) => (
              <motion.div
                key={stat.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-[2.5rem] border-white/5"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{stat.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold">{loading ? '...' : stat.published}</p>
                    <p className="text-[8px] font-bold uppercase text-emerald-500">Published</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white/20">{loading ? '...' : stat.draft}</p>
                    <p className="text-[8px] font-bold uppercase text-white/20">Drafts</p>
                  </div>
                </div>
                <Link to={stat.href} className="mt-6 flex items-center justify-between text-[8px] font-bold uppercase tracking-widest text-white/20 hover:text-primary transition-colors py-2 border-t border-white/5">
                  Manage Content <ArrowUpRight className="w-3 h-3" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="space-y-8">
          <div className="glass p-10 rounded-[3rem] border-white/5 h-full">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              Latest Updates
            </h3>
            <div className="space-y-6">
              {loading ? (
                <div className="text-center py-20 text-white/20 italic">Scanning database...</div>
              ) : recentActivity.length === 0 ? (
                <div className="text-center py-20">
                  <MessageSquare className="w-12 h-12 text-white/5 mx-auto mb-4" />
                  <p className="text-white/20 text-xs italic">No recent activity found.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex gap-4 group">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center z-10 relative group-hover:bg-primary/20 transition-colors">
                          <activity.icon className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors" />
                        </div>
                        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-full bg-white/5 last:hidden" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-white/80 group-hover:text-white transition-colors">{activity.title}</p>
                        <p className="text-[10px] text-white/20 mt-1 uppercase font-bold tracking-tighter">
                          {new Date(activity.date).toLocaleDateString()} at {new Date(activity.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Link to="/admin/leads" className="mt-10 w-full py-4 glass border-white/5 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-all">
              View All Submissions <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
