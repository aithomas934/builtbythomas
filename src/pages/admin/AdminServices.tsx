import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Search, Edit2, Trash2, X, Check, Globe, Sparkles, CalendarRange, Box, Lock, Car, PencilRuler, Eye, FileText, Layout, Save, Trash, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { AdminSEOSection } from '@/src/components/admin/AdminSEOSection';
import { useForm } from 'react-hook-form';

const iconMap: Record<string, any> = {
  Globe, Sparkles, CalendarRange, Box, Lock, Car, PencilRuler, Eye, FileText, Layout
};

export function AdminServices() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const { register, handleSubmit, reset, setValue, watch } = useForm();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('sort_order', { ascending: true });
    
    if (error) console.error(error);
    else setServices(data || []);
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setMessage(null);
    const slug = data.slug || data.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    
    const payload = {
      ...data,
      slug,
      features: typeof data.features === 'string' ? data.features.split('\n').map((f: string) => f.trim()).filter(Boolean) : data.features,
      sort_order: parseInt(data.sort_order) || 0
    };

    if (editingItem) {
      const { error } = await supabase.from('services').update(payload).eq('id', editingItem.id);
      if (error) {
        setMessage({ type: 'error', text: 'Failed to update: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Service updated successfully' });
        fetchData();
        closeModal();
      }
    } else {
      const { error } = await supabase.from('services').insert([payload]);
      if (error) {
        setMessage({ type: 'error', text: 'Failed to create: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Service created successfully' });
        fetchData();
        closeModal();
      }
    }
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (!error) {
      setMessage({ type: 'success', text: 'Service deleted' });
      fetchData();
    } else {
      setMessage({ type: 'error', text: 'Delete failed' });
    }
  };

  const openModal = (item: any = null) => {
    setEditingItem(item);
    if (item) {
      Object.keys(item).forEach(key => {
        if (key === 'features') setValue('features', item.features?.join('\n') || '');
        else setValue(key, item[key] ?? '');
      });
    } else {
      reset({
        title: '',
        slug: '',
        short_description: '',
        long_description: '',
        icon_name: 'Globe',
        image_url: '',
        features: '',
        cta_text: 'Get Started',
        cta_link: '/contact',
        status: 'published',
        sort_order: services.length,
        seo_title: '',
        seo_description: '',
        canonical_url: '',
        og_image_url: '',
        no_index: false
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    reset();
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-display font-bold">Manage Services</h3>
          <p className="text-white/40 text-sm mt-1">Configure your service offerings and expertise</p>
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
            Add Service
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-white/20 italic">Loading services...</div>
        ) : services.map((item, idx) => {
          const Icon = iconMap[item.icon_name] || iconMap.Globe;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass p-8 rounded-[2rem] border-white/5 relative group hover:bg-white/[0.02] transition-colors"
            >
              <div className="absolute top-6 right-6 flex items-center gap-2">
                <div className={cn(
                  "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border",
                  item.status === 'published' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-orange-500/10 border-orange-500/20 text-orange-500"
                )}>
                  {item.status}
                </div>
              </div>

              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 transition-all group-hover:bg-primary group-hover:text-white group-hover:rotate-6">
                <Icon className="w-6 h-6" />
              </div>
              
              <h4 className="font-bold text-xl mb-1 truncate pr-16">{item.title}</h4>
              <p className="text-[10px] text-white/20 font-mono mb-4">/{item.slug}</p>
              <p className="text-white/60 text-xs mb-8 line-clamp-3 leading-relaxed">{item.short_description}</p>

              <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                <div className="flex gap-2">
                  <button onClick={() => openModal(item)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-primary transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-red-500 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-[10px] text-white/20 font-bold uppercase tracking-widest">
                  Order: {item.sort_order}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-x-6 top-10 bottom-10 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[800px] glass p-10 rounded-[3rem] border-white/10 z-[201] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8 sticky top-0 bg-dark/80 backdrop-blur-md z-10 py-2">
                <h3 className="text-2xl font-display font-bold">{editingItem ? 'Edit' : 'New'} Service</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Title</label>
                    <input {...register('title', { required: true })} placeholder="e.g. Custom Web Development" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Slug</label>
                    <input {...register('slug')} placeholder="custom-web-development" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Icon</label>
                    <select {...register('icon_name')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm appearance-none cursor-pointer">
                      {Object.keys(iconMap).map(icon => <option key={icon} value={icon} className="bg-dark">{icon}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Sort Order</label>
                    <input type="number" {...register('sort_order')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Short Description (Cards)</label>
                  <textarea {...register('short_description', { required: true })} rows={3} placeholder="Brief summary for service cards..." className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Long Description (Detail Page)</label>
                  <textarea {...register('long_description')} rows={6} placeholder="Detailed explanation of the service..." className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Features (One per line)</label>
                    <textarea {...register('features')} rows={5} placeholder="Fast Loading&#10;SEO Optimized&#10;Mobile Ready" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none" />
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Main Image URL</label>
                      <input {...register('image_url')} placeholder="https://..." className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Text</label>
                        <input {...register('cta_text')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Link</label>
                        <input {...register('cta_link')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                      </div>
                    </div>
                  </div>
                </div>

                <AdminSEOSection register={register} watch={watch} setValue={setValue} />

                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20">
                  <p className="text-xs text-primary font-medium flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Visibility Note: Published services appear on the public Services page. Draft services are hidden.
                  </p>
                </div>

                <div className="flex items-center gap-10 p-6 glass border-white/5 rounded-3xl">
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
                      {watch('status') === 'published' ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>

                <button type="submit" className="w-full py-5 bg-primary text-white rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  <Save className="w-5 h-5" />
                  {editingItem ? 'Update Service' : 'Create Service'}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
