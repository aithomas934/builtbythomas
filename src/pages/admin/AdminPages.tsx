import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Plus, Search, Edit2, Trash2, X, Check, 
  Eye, Layout, Settings, Image as ImageIcon,
  Link as LinkIcon, FileText, ChevronDown,
  Navigation, PanelBottom as FooterIcon
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { cn } from '@/src/lib/utils';
import { AdminSEOSection } from '@/src/components/admin/AdminSEOSection';

export function AdminPages() {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<any | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const { register, handleSubmit, reset, setValue, watch } = useForm();
  const pageTitle = watch('title');

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    setLoading(true);
    setDbError(null);
    const { data, error } = await supabase
      .from('pages')
      .select('*')
      .order('sort_order', { ascending: true });
    
    if (error) {
      console.error(error);
      setDbError(error.message);
    } else {
      setPages(data || []);
    }
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setMessage(null);
    const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const payload = {
      ...data,
      slug,
      sort_order: parseInt(data.sort_order) || 0
    };

    if (editingPage) {
      const { error } = await supabase
        .from('pages')
        .update(payload)
        .eq('id', editingPage.id);
      
      if (error) {
        setMessage({ type: 'error', text: 'Failed to update: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Page updated successfully' });
        fetchPages();
        closeModal();
      }
    } else {
      const { error } = await supabase
        .from('pages')
        .insert([payload]);
      
      if (error) {
        setMessage({ type: 'error', text: 'Failed to create: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Page created successfully' });
        fetchPages();
        closeModal();
      }
    }
  };

  const deletePage = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this page? This cannot be undone.')) return;
    const { error } = await supabase
      .from('pages')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setMessage({ type: 'success', text: 'Page deleted' });
      fetchPages();
    } else {
      setMessage({ type: 'error', text: 'Delete failed: ' + error.message });
    }
  };

  const openModal = (page: any = null) => {
    if (page) {
      setEditingPage(page);
      Object.keys(page).forEach(key => setValue(key, page[key] ?? ''));
    } else {
      setEditingPage(null);
      reset({
        title: '',
        slug: '',
        page_type: 'standard',
        status: 'published',
        seo_title: '',
        seo_description: '',
        canonical_url: '',
        og_image_url: '',
        no_index: false,
        hero_title: '',
        hero_subtitle: '',
        hero_cta_text: 'Get Started',
        hero_cta_link: '/contact',
        featured_image_url: '',
        content: '',
        sort_order: pages.length,
        show_in_navigation: false,
        show_in_footer: false
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPage(null);
    reset();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-display font-bold">Pages CMS</h3>
          <p className="text-white/40 text-sm mt-1">Manage dynamic content pages and landing pages.</p>
        </div>
        
        <div className="flex items-center gap-4">
          {message && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-medium",
                message.type === 'success' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-red-500/10 border-red-500/20 text-red-500"
              )}
            >
              {message.type === 'success' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
              {message.text}
            </motion.div>
          )}
          <button 
            onClick={() => openModal()}
            className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5" />
            New Page
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 glass rounded-3xl animate-pulse" />
          ))
        ) : dbError ? (
          <div className="p-20 glass rounded-[3rem] border-red-500/10 text-center">
            <X className="w-12 h-12 text-red-500/20 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-2 text-red-500">Database Connection Error</h4>
            <p className="text-white/40 italic">{dbError}</p>
            <p className="text-[10px] uppercase font-bold tracking-widest text-white/20 mt-6">
              Make sure the 'pages' table exists in Supabase.
            </p>
          </div>
        ) : pages.length === 0 ? (
          <div className="p-20 glass rounded-[3rem] border-white/5 text-center">
            <Layout className="w-12 h-12 text-white/10 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-2">No Dynamic Pages Found</h4>
            <p className="text-white/40 italic mb-8">This CMS manages dynamic pages like Terms, Policies, or special landing pages.</p>
            <div className="max-w-md mx-auto p-6 glass border-white/5 rounded-2xl text-left bg-white/[0.01]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-4">Note on existing pages:</p>
              <p className="text-xs text-white/40 leading-relaxed">
                Core pages (Home, Work, Services, etc.) are built as fast-loading templates. To manage their SEO, you can add them here as dynamic pages using their slugs (e.g., 'about', 'contact').
              </p>
            </div>
          </div>
        ) : (
          pages.map((page) => (
            <div 
              key={page.id}
              className="glass p-6 rounded-3xl border-white/5 flex items-center justify-between group hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">{page.title}</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-[10px] font-mono text-white/20">/{page.slug}</span>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border",
                      page.status === 'published' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-orange-500/10 border-orange-500/20 text-orange-500"
                    )}>
                      {page.status}
                    </span>
                    {page.show_in_navigation && (
                      <span className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest text-primary">
                        <Navigation className="w-2 h-2" /> Nav
                      </span>
                    )}
                    {page.show_in_footer && (
                      <span className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest text-secondary">
                        <FooterIcon className="w-2 h-2" /> Footer
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => openModal(page)}
                  className="p-3 hover:bg-white/10 rounded-xl transition-colors text-white/40 hover:text-white"
                >
                  <Edit2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => deletePage(page.id)}
                  className="p-3 hover:bg-red-500/10 rounded-xl transition-colors text-white/40 hover:text-red-500"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl max-h-[90vh] glass border-white/10 rounded-[3rem] overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-display font-bold">{editingPage ? 'Edit Page' : 'New CMS Page'}</h3>
                  <p className="text-white/40 text-xs mt-1">{pageTitle || 'Standard Page'}</p>
                </div>
                <button onClick={closeModal} className="p-3 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-8 h-8" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-12 overflow-y-auto pr-4 pb-32 flex-grow scrollbar-hide">
                {/* Basic Section */}
                <div className="space-y-8">
                  <div className="flex items-center gap-3 text-primary">
                    <Layout className="w-5 h-5" />
                    <h4 className="font-bold text-sm uppercase tracking-widest">Base Configuration</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Title</label>
                      <input {...register('title', { required: true })} placeholder="e.g. Terms of Service" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Slug</label>
                      <div className="relative">
                        <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <input {...register('slug')} placeholder="terms-and-conditions" className="w-full pl-14 pr-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Page Type</label>
                      <select {...register('page_type')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm appearance-none cursor-pointer">
                        <option value="standard" className="bg-dark">Standard</option>
                        <option value="landing" className="bg-dark">Landing Page</option>
                        <option value="legal" className="bg-dark">Legal / Policy</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Sort Order</label>
                      <input type="number" {...register('sort_order')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                    </div>
                    <div className="flex flex-col justify-center gap-4 pt-6">
                      <div 
                        onClick={() => setValue('show_in_navigation', !watch('show_in_navigation'))}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div className={cn(
                          "w-10 h-5 rounded-full relative transition-colors duration-300",
                          watch('show_in_navigation') ? "bg-primary" : "bg-white/10"
                        )}>
                          <div className={cn(
                            "absolute top-1 w-3 h-3 rounded-full bg-white transition-all duration-300",
                            watch('show_in_navigation') ? "left-6" : "left-1"
                          )} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">Show in Nav</span>
                      </div>
                      <div 
                        onClick={() => setValue('show_in_footer', !watch('show_in_footer'))}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div className={cn(
                          "w-10 h-5 rounded-full relative transition-colors duration-300",
                          watch('show_in_footer') ? "bg-secondary" : "bg-white/10"
                        )}>
                          <div className={cn(
                            "absolute top-1 w-3 h-3 rounded-full bg-white transition-all duration-300",
                            watch('show_in_footer') ? "left-6" : "left-1"
                          )} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">Show in Footer</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hero Section */}
                <div className="space-y-8 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-3 text-secondary">
                    <Layout className="w-5 h-5" />
                    <h4 className="font-bold text-sm uppercase tracking-widest">Hero Header</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Hero Title</label>
                      <input {...register('hero_title')} placeholder="Large headline for the page" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Hero Subtitle</label>
                      <input {...register('hero_subtitle')} placeholder="Supporting description under title" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Text</label>
                      <input {...register('hero_cta_text')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Link</label>
                      <input {...register('hero_cta_link')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="space-y-8 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-3 text-white">
                    <FileText className="w-5 h-5" />
                    <h4 className="font-bold text-sm uppercase tracking-widest">Main Content</h4>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Featured Image URL</label>
                    <div className="relative">
                      <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input {...register('featured_image_url')} className="w-full pl-14 pr-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Body Content (Markdown/HTML)</label>
                    <textarea {...register('content')} rows={15} className="w-full px-8 py-8 rounded-[2.5rem] glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono leading-relaxed" />
                  </div>
                </div>

                {/* SEO Section */}
                <AdminSEOSection register={register} watch={watch} setValue={setValue} />

                {/* Visibility */}
                <div className="flex items-center gap-10 p-8 glass border-white/5 rounded-3xl">
                  <div 
                    onClick={() => setValue('status', watch('status') === 'published' ? 'draft' : 'published')}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div className={cn(
                      "w-12 h-6 rounded-full relative transition-colors duration-300",
                      watch('status') === 'published' ? "bg-primary" : "bg-white/10"
                    )}>
                      <div className={cn(
                        "absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300",
                        watch('status') === 'published' ? "left-7" : "left-1"
                      )} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                      Status: {watch('status') === 'published' ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-[10px] text-white/20 italic">Draft pages are only visible in this admin dashboard.</p>
                </div>

                <div className="sticky bottom-0 pt-8 pb-4 bg-transparent">
                  <button type="submit" className="w-full py-6 bg-primary text-white rounded-[2rem] font-bold flex items-center justify-center gap-4 shadow-2xl shadow-primary/40 hover:scale-[1.02] active:scale-100 transition-all">
                    <Check className="w-6 h-6" />
                    {editingPage ? 'Update CMS Page' : 'Create & Publish Page'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
