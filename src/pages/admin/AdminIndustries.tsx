import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Plus, Search, Edit2, 
  Trash2, X, Check, Eye, EyeOff,
  Car, Utensils, Scissors, UserCircle, 
  Wrench, Paintbrush, Loader2, Image as ImageIcon
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { AdminSEOSection } from '@/src/components/admin/AdminSEOSection';
import { useForm } from 'react-hook-form';

const iconMap: { [key: string]: any } = {
  Car, Eye, Utensils, Scissors, UserCircle, Wrench, Paintbrush, Building2
};

export function AdminIndustries() {
  const [industries, setIndustries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndustry, setEditingIndustry] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const { register, handleSubmit, reset, setValue, watch } = useForm();

  useEffect(() => {
    fetchIndustries();
  }, []);

  const fetchIndustries = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('industries')
      .select('*')
      .order('sort_order', { ascending: true });
    
    if (error) console.error(error);
    else setIndustries(data || []);
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setMessage(null);
    setLoading(true);
    const slug = data.slug || data.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    
    const payload = {
      ...data,
      slug,
      features: typeof data.features_list === 'string' ? data.features_list.split('\n').map((f: string) => f.trim()).filter(Boolean) : data.features_list,
      pain_points: typeof data.pain_points_list === 'string' ? data.pain_points_list.split('\n').map((p: string) => p.trim()).filter(Boolean) : data.pain_points_list,
      recommended_features: typeof data.recommended_features_list === 'string' ? data.recommended_features_list.split('\n').map((f: string) => f.trim()).filter(Boolean) : data.recommended_features_list,
      example_use_cases: typeof data.example_use_cases_list === 'string' ? data.example_use_cases_list.split('\n').map((u: string) => u.trim()).filter(Boolean) : data.example_use_cases_list,
      sort_order: parseInt(data.sort_order) || 0
    };

    delete payload.features_list;
    delete payload.pain_points_list;
    delete payload.recommended_features_list;
    delete payload.example_use_cases_list;

    if (editingIndustry) {
      const { error } = await supabase
        .from('industries')
        .update(payload)
        .eq('id', editingIndustry.id);
      
      if (error) {
        setMessage({ type: 'error', text: 'Update failed: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Industry updated' });
        setIsModalOpen(false);
        fetchIndustries();
      }
    } else {
      const { error } = await supabase
        .from('industries')
        .insert([payload]);
      
      if (error) {
        setMessage({ type: 'error', text: 'Creation failed: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Industry published' });
        setIsModalOpen(false);
        fetchIndustries();
      }
    }

    setLoading(false);
    setEditingIndustry(null);
  };

  const deleteIndustry = async (id: string) => {
    if (!window.confirm('Verwijderen?')) return;
    const { error } = await supabase.from('industries').delete().eq('id', id);
    if (error) {
      setMessage({ type: 'error', text: 'Delete failed' });
    } else {
      setMessage({ type: 'success', text: 'Industry deleted' });
      fetchIndustries();
    }
  };

  const openEdit = (industry: any) => {
    setEditingIndustry(industry);
    Object.keys(industry).forEach(key => {
      if (key === 'features') setValue('features_list', industry.features?.join('\n') || '');
      else if (key === 'pain_points') setValue('pain_points_list', industry.pain_points?.join('\n') || '');
      else if (key === 'recommended_features') setValue('recommended_features_list', industry.recommended_features?.join('\n') || '');
      else if (key === 'example_use_cases') setValue('example_use_cases_list', industry.example_use_cases?.join('\n') || '');
      else setValue(key, industry[key] ?? '');
    });
    setIsModalOpen(true);
  };

  const filtered = industries.filter(i => i.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-display font-bold">Industry Landing Pages</h3>
          <p className="text-white/40 text-sm mt-1">Targeted landing pages for specific niche sectors.</p>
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
            onClick={() => { setEditingIndustry(null); reset({
              title: '',
              slug: '',
              short_description: '',
              full_description: '',
              icon_name: 'Building2',
              image_url: '',
              cta_text: 'Get Started',
              cta_link: '/contact',
              status: 'published',
              sort_order: industries.length,
              features_list: '',
              pain_points_list: '',
              recommended_features_list: '',
              example_use_cases_list: '',
              seo_title: '',
              seo_description: '',
              canonical_url: '',
              og_image_url: '',
              no_index: false
            }); setIsModalOpen(true); }}
            className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5" />
            Add Industry
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && !industries.length ? (
          <div className="col-span-full py-20 text-center text-white/20 italic">Loading...</div>
        ) : filtered.map((industry, idx) => {
          const Icon = iconMap[industry.icon_name] || Building2;
          return (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass rounded-[2rem] border-white/5 overflow-hidden flex flex-col"
            >
              <div className="h-32 bg-white/5 relative overflow-hidden">
                {industry.image_url ? (
                  <img src={industry.image_url} alt="" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-white/10" />
                  </div>
                )}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[8px] font-bold uppercase tracking-widest text-primary">
                  {industry.status}
                </div>
              </div>

              <div className="p-8 flex-grow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold">{industry.title}</h4>
                </div>
                <p className="text-xs text-white/40 italic line-clamp-2 mb-6">{industry.short_description}</p>
                
                <div className="flex gap-2">
                   <div className="px-3 py-1 rounded-full bg-white/5 text-[9px] font-bold text-white/30 uppercase tracking-widest">
                    {industry.features?.length || 0} Features
                   </div>
                   <div className="px-3 py-1 rounded-full bg-white/5 text-[9px] font-bold text-white/30 uppercase tracking-widest">
                    {industry.pain_points?.length || 0} Pain Points
                   </div>
                </div>
              </div>

              <div className="p-6 bg-white/[0.02] border-t border-white/5 flex justify-between items-center">
                 <div className="flex gap-2">
                    <button onClick={() => openEdit(industry)} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-white">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteIndustry(industry.id)} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                 </div>
                 <Link to={`/industries/${industry.slug}`} className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">
                  View Page
                 </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[600] flex items-center justify-center p-8">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md" 
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h2 className="text-3xl font-display font-bold">
                    {editingIndustry ? 'Edit Industry' : 'Add New Industry'}
                  </h2>
                  <p className="text-white/40 text-sm italic">Define the landing page for this niche.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-3 hover:bg-white/5 rounded-full transition-colors text-white/40"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 overflow-y-auto pr-4 scrollbar-hide pb-20">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Industry Title</label>
                    <input 
                      {...register('title', { required: true })}
                      placeholder="e.g. Restaurants & Cafés"
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Slug</label>
                    <input 
                      {...register('slug')}
                      placeholder="restaurants-cafes"
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 transition-all text-sm font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Icon (Lucide)</label>
                    <select 
                      {...register('icon_name')}
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 transition-all text-sm appearance-none cursor-pointer"
                    >
                      {Object.keys(iconMap).map(k => <option key={k} value={k} className="bg-dark">{k}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Sort Order</label>
                    <input 
                      type="number"
                      {...register('sort_order')}
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Short Preview Description</label>
                  <textarea 
                    {...register('short_description')}
                    rows={2}
                    className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 text-sm italic resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Full Page Content (Long Description)</label>
                  <textarea 
                    {...register('full_description')}
                    rows={6}
                    className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 text-sm leading-relaxed resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Pain Points (One per line)</label>
                    <textarea 
                      {...register('pain_points_list')}
                      rows={5}
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-red-500/30 text-xs italic resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Smart Solutions / Recommended Features</label>
                    <textarea 
                      {...register('recommended_features_list')}
                      rows={5}
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-green-500/30 text-xs font-bold resize-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Example Use Cases (One per line)</label>
                    <textarea 
                      {...register('example_use_cases_list')}
                      rows={5}
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/30 text-xs resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Key Features (One per line)</label>
                    <textarea 
                      {...register('features_list')}
                      rows={5}
                      className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/30 text-xs resize-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Text</label>
                    <input {...register('cta_text')} className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px) font-bold uppercase tracking-widest text-white/40 ml-4">CTA Link</label>
                    <input {...register('cta_link')} className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 text-sm font-mono" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Hero Image URL</label>
                  <input 
                    {...register('image_url')}
                    placeholder="https://..."
                    className="w-full px-8 py-4 rounded-2xl glass border-white/5 outline-none focus:border-primary/50 text-sm font-mono"
                  />
                </div>

                <AdminSEOSection register={register} watch={watch} setValue={setValue} />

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

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 bg-primary text-white rounded-3xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-100 transition-all disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : editingIndustry ? 'Update Page' : 'Publish Landing Page'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
