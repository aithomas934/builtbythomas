import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Search, Edit2, Trash2, X, Check, Globe, Sparkles, CalendarRange, Box, Lock, Car, PencilRuler } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useForm } from 'react-hook-form';

const iconMap: Record<string, any> = {
  Globe, Sparkles, CalendarRange, Box, Lock, Car, PencilRuler
};

export function AdminServices() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  
  const { register, handleSubmit, reset, setValue } = useForm();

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
    if (editingItem) {
      const { error } = await supabase.from('services').update(data).eq('id', editingItem.id);
      if (!error) fetchData();
    } else {
      const { error } = await supabase.from('services').insert([data]);
      if (!error) fetchData();
    }
    closeModal();
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm('Delete this service?')) return;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (!error) fetchData();
  };

  const openModal = (item: any = null) => {
    setEditingItem(item);
    if (item) {
      Object.keys(item).forEach(key => setValue(key, item[key]));
    } else {
      reset({
        title: '',
        short_description: '',
        icon_name: 'Globe',
        status: 'published',
        sort_order: services.length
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
        <h3 className="text-2xl font-display font-bold">Manage Services</h3>
        <button 
          onClick={() => openModal()}
          className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          Add Service
        </button>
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
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 transition-all group-hover:bg-primary group-hover:text-white group-hover:rotate-6">
                <Icon className="w-6 h-6" />
              </div>
              
              <h4 className="font-bold text-xl mb-3">{item.title}</h4>
              <p className="text-white/60 text-xs mb-8 line-clamp-3 leading-relaxed">{item.short_description}</p>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex gap-2">
                  <button onClick={() => openModal(item)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-primary transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-red-500 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                {item.status === 'draft' && (
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-white/40">Draft</span>
                )}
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
              className="fixed inset-x-6 top-20 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[600px] glass p-10 rounded-[3rem] border-white/10 z-[201]"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display font-bold">{editingItem ? 'Edit' : 'New'} Service</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Title</label>
                    <input {...register('title', { required: true })} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Icon Name</label>
                    <select {...register('icon_name')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm appearance-none cursor-pointer">
                      {Object.keys(iconMap).map(icon => <option key={icon} value={icon} className="bg-dark">{icon}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Short Description</label>
                  <textarea {...register('short_description', { required: true })} rows={4} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Sort Order</label>
                    <input type="number" {...register('sort_order')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Status</label>
                    <select {...register('status')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm appearance-none cursor-pointer">
                      <option value="published" className="bg-dark">Published</option>
                      <option value="draft" className="bg-dark">Draft</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20">
                  {editingItem ? 'Update Service' : 'Create Service'}
                  <Check className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
