import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Search, Edit2, Trash2, X, Check, Star, Quote } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useForm } from 'react-hook-form';

export function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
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
      .from('testimonials')
      .select('*')
      .order('sort_order', { ascending: true });
    
    if (error) console.error(error);
    else setTestimonials(data || []);
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    const payload = {
      ...data,
      rating: parseInt(data.rating)
    };

    if (editingItem) {
      const { error } = await supabase.from('testimonials').update(payload).eq('id', editingItem.id);
      if (!error) fetchData();
    } else {
      const { error } = await supabase.from('testimonials').insert([payload]);
      if (!error) fetchData();
    }
    closeModal();
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm('Delete this testimonial?')) return;
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (!error) fetchData();
  };

  const openModal = (item: any = null) => {
    setEditingItem(item);
    if (item) {
      Object.keys(item).forEach(key => setValue(key, item[key]));
    } else {
      reset({
        client_name: '',
        client_role: '',
        content: '',
        rating: 5,
        status: 'published'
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
        <h3 className="text-2xl font-display font-bold">Manage Testimonials</h3>
        <button 
          onClick={() => openModal()}
          className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          Add Testimonial
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-white/20 italic">Loading testimonials...</div>
        ) : testimonials.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass p-8 rounded-[2.5rem] border-white/5 relative group hover:bg-white/[0.02] transition-colors"
          >
            <Quote className="absolute top-8 right-8 w-10 h-10 text-white/[0.02] -scale-x-100" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("w-3 h-3", i < item.rating ? "text-primary fill-primary" : "text-white/10")} />
              ))}
            </div>

            <p className="text-white/60 text-sm mb-8 leading-relaxed italic">"{item.content}"</p>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold">{item.client_name}</h4>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.client_role}</p>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openModal(item)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-primary hover:bg-primary/10 transition-all">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-red-500 hover:bg-red-500/10 transition-all">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {item.status === 'draft' && (
              <div className="absolute top-4 left-8 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-white/40">Draft</div>
            )}
          </motion.div>
        ))}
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
                <h3 className="text-2xl font-display font-bold">{editingItem ? 'Edit' : 'New'} Testimonial</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Client Name</label>
                    <input {...register('client_name', { required: true })} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Client Role</label>
                    <input {...register('client_role')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Content</label>
                  <textarea {...register('content', { required: true })} rows={4} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Rating (1-5)</label>
                    <input type="number" min="1" max="5" {...register('rating')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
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
                  {editingItem ? 'Update' : 'Create'}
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
