import React, { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Search, Edit2, Trash2, X, Check, DollarSign, List, Shield, Zap, Star } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useForm } from 'react-hook-form';

export function AdminPricing() {
  const [plans, setPlans] = useState<any[]>([]);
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
      .from('pricing_plans')
      .select('*')
      .order('sort_order', { ascending: true });
    
    if (error) console.error(error);
    else setPlans(data || []);
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setMessage(null);
    const slug = data.slug || data.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    
    const payload = {
      ...data,
      slug,
      features: typeof data.features === 'string' ? data.features.split('\n').map((f: string) => f.trim()).filter(Boolean) : data.features,
      is_popular: !!data.is_popular,
      sort_order: parseInt(data.sort_order) || 0
    };

    if (editingItem) {
      const { error } = await supabase.from('pricing_plans').update(payload).eq('id', editingItem.id);
      if (error) {
        setMessage({ type: 'error', text: 'Failed to update: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Plan updated successfully' });
        fetchData();
        closeModal();
      }
    } else {
      const { error } = await supabase.from('pricing_plans').insert([payload]);
      if (error) {
        setMessage({ type: 'error', text: 'Failed to create: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Plan created successfully' });
        fetchData();
        closeModal();
      }
    }
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm('Delete this plan?')) return;
    const { error } = await supabase.from('pricing_plans').delete().eq('id', id);
    if (!error) fetchData();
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
        name: '',
        slug: '',
        price_prefix: 'Vanaf',
        price: '750',
        price_suffix: 'eenmalig',
        description: '',
        features: '',
        cta_label: 'Start a project',
        cta_url: '/contact',
        is_popular: false,
        status: 'published',
        sort_order: plans.length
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
          <h3 className="text-2xl font-display font-bold">Manage Pricing Plans</h3>
          <p className="text-white/40 text-sm mt-1">Configure your product packages and pricing tiers</p>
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
            Add Plan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-white/20 italic">Loading plans...</div>
        ) : plans.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={cn(
              "glass p-8 rounded-[2.5rem] border-white/5 relative group hover:bg-white/[0.02] transition-colors flex flex-col",
              item.is_popular && "border-primary/30 ring-1 ring-primary/20 bg-primary/[0.03]"
            )}
          >
            <div className="absolute top-6 right-6 flex items-center gap-2">
              <div className={cn(
                "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border",
                item.status === 'published' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-orange-500/10 border-orange-500/20 text-orange-500"
              )}>
                {item.status}
              </div>
            </div>

            {item.is_popular && (
              <div className="absolute top-0 right-10 -translate-y-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                <Star className="w-3 h-3" /> Popular
              </div>
            )}
            
            <div className="mb-6">
              <h4 className="font-bold text-xl mb-1 truncate pr-16">{item.name}</h4>
              <p className="text-[10px] text-white/20 font-mono mb-2">/{item.slug}</p>
              <div className="text-2xl font-display font-bold text-primary">
                <span className="text-[10px] text-white/40 font-normal mr-1">{item.price_prefix}</span>
                {item.price}
                <span className="text-[10px] text-white/40 font-normal ml-1">{item.price_suffix}</span>
              </div>
            </div>
            
            <p className="text-white/60 text-[11px] mb-6 line-clamp-2 leading-relaxed italic">{item.description}</p>

            <div className="space-y-2 mb-8 flex-grow">
              {item.features?.slice(0, 5).map((f: string, i: number) => (
                <div key={i} className="flex items-center gap-2 text-[10px] text-white/40">
                  <Check className="w-3 h-3 text-primary shrink-0" />
                  <span className="truncate">{f}</span>
                </div>
              ))}
              {item.features?.length > 5 && <div className="text-[10px] text-white/20 pl-5">+{item.features.length - 5} more...</div>}
            </div>

            <div className="flex items-center justify-between pb-2 border-t border-white/5 pt-6 mt-auto">
              <div className="flex gap-2">
                <button onClick={() => openModal(item)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-primary transition-all">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-red-500 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Order: {item.sort_order}</span>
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
              className="fixed inset-x-6 top-10 bottom-10 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[700px] glass p-10 rounded-[3rem] border-white/10 z-[201] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display font-bold">{editingItem ? 'Edit' : 'New'} Pricing Plan</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Plan Name</label>
                    <input {...register('name', { required: true })} placeholder="e.g. Starter Website" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Slug</label>
                    <input {...register('slug')} placeholder="starter-website" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Price Prefix</label>
                    <input {...register('price_prefix')} placeholder="Vanaf" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Price Value</label>
                    <input {...register('price', { required: true })} placeholder="750" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Price Suffix</label>
                    <input {...register('price_suffix')} placeholder="eenmalig" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Description (Tagline)</label>
                  <input {...register('description')} placeholder="e.g. Small businesses that want to look professional online" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Features (One per line)</label>
                  <textarea {...register('features', { required: true })} rows={6} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none font-mono" placeholder="Modern design&#10;Responsive layout&#10;..." />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Label</label>
                    <input {...register('cta_label')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA URL</label>
                    <input {...register('cta_url')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Sort Order</label>
                    <input type="number" {...register('sort_order')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="flex items-center gap-3 pt-6">
                    <div 
                      onClick={() => setValue('is_popular', !watch('is_popular'))}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <div className={cn(
                        "w-10 h-5 rounded-full relative transition-colors duration-300",
                        watch('is_popular') ? "bg-primary" : "bg-white/10"
                      )}>
                        <div className={cn(
                          "absolute top-1 w-3 h-3 rounded-full bg-white transition-all duration-300",
                          watch('is_popular') ? "left-6" : "left-1"
                        )} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white">Recommended</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20">
                  <p className="text-xs text-primary font-medium">
                    Note: Published packages appear on the pricing page. Draft packages are hidden.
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

                <button type="submit" className="w-full py-5 bg-primary text-white rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
                  {editingItem ? 'Update Plan' : 'Create Plan'}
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
