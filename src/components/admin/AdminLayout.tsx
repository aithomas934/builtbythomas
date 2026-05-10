import React from 'react';
import { SEO } from '../SEO';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FolderKanban, Upload, 
  Briefcase, Building2, MessageSquare, 
  HelpCircle, Play, Inbox, Scan, 
  Calculator, Car, Settings, LogOut,
  ChevronRight, CreditCard, Newspaper,
  Calendar, Users, Navigation
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';

const menuItems = [
  { group: 'General', items: [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { name: 'Uploads', icon: Upload, href: '/admin/uploads' },
  ]},
  { group: 'Content CMS', items: [
    { name: 'Pages', icon: LayoutDashboard, href: '/admin/pages' },
    { name: 'Navigation', icon: Navigation, href: '/admin/navigation' },
    { name: 'Projects', icon: FolderKanban, href: '/admin/projects' },
    { name: 'Blog / Insights', icon: Newspaper, href: '/admin/blog' },
    { name: 'Pricing', icon: CreditCard, href: '/admin/pricing' },
    { name: 'Services', icon: Briefcase, href: '/admin/services' },
    { name: 'Industries', icon: Building2, href: '/admin/industries' },
    { name: 'Testimonials', icon: MessageSquare, href: '/admin/testimonials' },
    { name: 'FAQ', icon: HelpCircle, href: '/admin/faqs' },
    { name: 'Demo Cards', icon: Play, href: '/admin/demos' },
    { name: 'Automotive', icon: Car, href: '/admin/automotive' },
  ]},
  { group: 'Leads & Data', items: [
    { name: 'Contact Submissions', icon: Inbox, href: '/admin/leads' },
    { name: 'Booking Requests', icon: Calendar, href: '/admin/bookings' },
    { name: 'Newsletter / Leads', icon: Users, href: '/admin/newsletter' },
    { name: 'Website Scans', icon: Scan, href: '/admin/scans' },
    { name: 'Calculator', icon: Calculator, href: '/admin/calculator' },
  ]},
  { group: 'System', items: [
    { name: 'Settings', icon: Settings, href: '/admin/settings' },
  ]}
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <SEO robots="noindex, nofollow" />
      {/* Sidebar */}
      <aside className="w-80 border-r border-white/5 bg-black/50 backdrop-blur-xl p-8 flex flex-col sticky top-0 h-screen hidden lg:flex">
        <div className="mb-12">
          <Link to="/" className="text-xl font-display font-bold tracking-tighter flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm">b</span>
            <span>builtbythomas<span className="text-primary italic">.admin</span></span>
          </Link>
        </div>

        <nav className="flex-grow space-y-8 overflow-y-auto pr-4 scrollbar-hide">
          {menuItems.map(group => (
            <div key={group.group}>
              <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 mb-4 px-4">{group.group}</h5>
              <div className="space-y-1">
                {group.items.map(item => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group ${
                        isActive 
                          ? 'bg-primary/20 text-primary border border-primary/20' 
                          : 'text-white/40 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <item.icon className="w-5 h-5" />
                        <span className="text-sm font-semibold">{item.name}</span>
                      </div>
                      {isActive && <ChevronRight className="w-4 h-4" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-8 flex items-center gap-4 p-4 rounded-2xl text-white/40 hover:text-red-500 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow min-h-screen overflow-x-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 sticky top-0 bg-black/50 backdrop-blur-md z-[100]">
          <h2 className="text-xl font-bold font-display">
            {menuItems.flatMap(g => g.items).find(i => i.href === location.pathname)?.name || 'Admin'}
          </h2>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs font-bold text-white/80">Admin Account</p>
              <p className="text-[10px] text-primary">thomasverhulst@live.nl</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary p-px">
              <div className="w-full h-full rounded-full bg-dark flex items-center justify-center font-bold text-sm">T</div>
            </div>
          </div>
        </header>

        <div className="p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
