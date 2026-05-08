import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Search, Edit2, Trash2, X, Check, HelpCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useForm } from 'react-hook-form';

export function AdminFAQ() {
  const [faqs, setFaqs] = useState<any[]>([]);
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
      .from('faqs')
      .select('*')
      .order('sort_order', { ascending: true });
    
    if (error) console.error(error);
    else setFaqs(data || []);
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    if (editingItem) {
      const { error } = await supabase.from('faqs').update(data).eq('id', editingItem.id);
      if (!error) fetchData();
    } else {
      const { error } = await supabase.from('faqs').insert([data]);
      if (!error) fetchData();
    }
    closeModal();
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm('Delete this FAQ?')) return;
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (!error) fetchData();
  };

  const openModal = (item: any = null) => {
    setEditingItem(item);
    if (item) {
      Object.keys(item).forEach(key => setValue(key, item[key]));
    } else {
      reset({
        question: '',
        answer: '',
        status: 'published',
        category: 'General'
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
        <h3 className="text-2xl font-display font-bold">Manage FAQ</h3>
        <button 
          onClick={() => openModal()}
          className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20"
        >
          <Plus className="w-5 h-5" />
          Add Question
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-20 text-center text-white/20 italic">Loading FAQ...</div>
        ) : faqs.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass p-6 rounded-2xl border-white/5 flex items-center justify-between group hover:bg-white/[0.02]"
          >
            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 flex-shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">{item.question}</h4>
                <p className="text-xs text-white/40 line-clamp-1">{item.answer}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-white/40">{item.category}</span>
              <div className="flex gap-2">
                <button onClick={() => openModal(item)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-primary transition-all">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-red-500 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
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
                <h3 className="text-2xl font-display font-bold">{editingItem ? 'Edit' : 'New'} Question</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Question</label>
                  <input {...register('question', { required: true })} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Answer</label>
                  <textarea {...register('answer', { required: true })} rows={5} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Category</label>
                    <input {...register('category')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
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
