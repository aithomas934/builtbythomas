import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Plus, Search, Edit2, Trash2, X, Check, 
  Navigation, PanelBottom, Link as LinkIcon,
  ChevronDown, Save, ExternalLink
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { cn } from '@/src/lib/utils';

export function AdminNavigation() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const { register, handleSubmit, reset, setValue, watch } = useForm();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('navigation_items')
      .select('*')
      .order('location', { ascending: true })
      .order('sort_order', { ascending: true });
    
    if (error) console.error(error);
    else setItems(data || []);
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setMessage(null);
    const payload = {
      ...data,
      sort_order: parseInt(data.sort_order) || 0,
      is_active: !!data.is_active,
      open_in_new_tab: !!data.open_in_new_tab
    };

    if (editingItem) {
      const { error } = await supabase
        .from('navigation_items')
        .update(payload)
        .eq('id', editingItem.id);
      
      if (error) {
        setMessage({ type: 'error', text: 'Failed to update: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Navigation item updated' });
        fetchItems();
        closeModal();
      }
    } else {
      const { error } = await supabase
        .from('navigation_items')
        .insert([payload]);
      
      if (error) {
        setMessage({ type: 'error', text: 'Failed to create: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Navigation item created' });
        fetchItems();
        closeModal();
      }
    }
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm('Delete this navigation link?')) return;
    const { error } = await supabase
      .from('navigation_items')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setMessage({ type: 'success', text: 'Item deleted' });
      fetchItems();
    } else {
      setMessage({ type: 'error', text: 'Delete failed' });
    }
  };

  const openModal = (item: any = null) => {
    if (item) {
      setEditingItem(item);
      Object.keys(item).forEach(key => setValue(key, item[key] ?? ''));
    } else {
      setEditingItem(null);
      reset({
        label: '',
        url: '',
        location: 'header',
        sort_order: items.length,
        open_in_new_tab: false,
        is_active: true
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    reset();
  };

  const headerItems = items.filter(i => i.location === 'header');
  const footerItems = items.filter(i => i.location === 'footer');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-display font-bold">Navigation Manager</h3>
          <p className="text-white/40 text-sm mt-1">Control header and footer links globally.</p>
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
            Add Link
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Header Navigation */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-primary">
            <Navigation className="w-5 h-5" />
            <h4 className="font-bold text-sm uppercase tracking-widest">Header Menu</h4>
          </div>
          <div className="space-y-4">
            {headerItems.length === 0 && !loading && (
              <div className="p-10 glass rounded-3xl border-white/5 text-center text-white/20 italic text-xs">
                No custom header links. Using defaults.
              </div>
            )}
            {headerItems.map((item) => (
              <NavItemCard key={item.id} item={item} onEdit={openModal} onDelete={deleteItem} />
            ))}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-secondary">
            <PanelBottom className="w-5 h-5" />
            <h4 className="font-bold text-sm uppercase tracking-widest">Footer Menu</h4>
          </div>
          <div className="space-y-4">
            {footerItems.length === 0 && !loading && (
              <div className="p-10 glass rounded-3xl border-white/5 text-center text-white/20 italic text-xs">
                No custom footer links. Using defaults.
              </div>
            )}
            {footerItems.map((item) => (
              <NavItemCard key={item.id} item={item} onEdit={openModal} onDelete={deleteItem} />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal} className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-lg glass border-white/10 rounded-[3rem] p-10">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display font-bold">Manage Link</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Label</label>
                  <input {...register('label', { required: true })} placeholder="e.g. Services" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">URL</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input {...register('url', { required: true })} placeholder="/services or https://..." className="w-full pl-14 pr-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Location</label>
                    <select {...register('location')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm appearance-none cursor-pointer">
                      <option value="header" className="bg-dark">Header</option>
                      <option value="footer" className="bg-dark">Footer</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Sort Order</label>
                    <input type="number" {...register('sort_order')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="flex flex-col gap-4 p-6 glass border-white/5 rounded-3xl">
                  <div onClick={() => setValue('is_active', !watch('is_active'))} className="flex items-center gap-3 cursor-pointer group">
                    <Toggle active={watch('is_active')} />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white">Active</span>
                  </div>
                  <div onClick={() => setValue('open_in_new_tab', !watch('open_in_new_tab'))} className="flex items-center gap-3 cursor-pointer group">
                    <Toggle active={watch('open_in_new_tab')} />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white">Open in New Tab</span>
                  </div>
                </div>

                <button type="submit" className="w-full py-5 bg-primary text-white rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
                  <Save className="w-5 h-5" />
                  Save Navigation Item
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItemCard({ item, onEdit, onDelete }: any) {
  return (
    <div className="glass p-5 rounded-2xl border-white/5 flex items-center justify-between group hover:bg-white/[0.02] transition-colors">
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
          item.is_active ? "bg-primary/10 text-primary" : "bg-white/5 text-white/20"
        )}>
          {item.location === 'header' ? <Navigation className="w-5 h-5" /> : <PanelBottom className="w-5 h-5" />}
        </div>
        <div>
          <h5 className="font-bold text-sm flex items-center gap-2">
            {item.label}
            {item.open_in_new_tab && <ExternalLink className="w-3 h-3 text-white/20" />}
          </h5>
          <p className="text-[10px] font-mono text-white/20 mt-0.5">{item.url}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[8px] font-bold text-white/40 uppercase mr-2">
          Order: {item.sort_order}
        </div>
        <button onClick={() => onEdit(item)} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white">
          <Edit2 className="w-4 h-4" />
        </button>
        <button onClick={() => onDelete(item.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-white/40 hover:text-red-500">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function Toggle({ active }: { active: boolean }) {
  return (
    <div className={cn(
      "w-10 h-5 rounded-full relative transition-colors duration-300",
      active ? "bg-primary" : "bg-white/10"
    )}>
      <div className={cn(
        "absolute top-1 w-3 h-3 rounded-full bg-white transition-all duration-300",
        active ? "left-6" : "left-1"
      )} />
    </div>
  );
}
