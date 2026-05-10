import React, { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Search, Edit2, Trash2, X, Check, FileText, Image as ImageIcon, Link as LinkIcon, Eye } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { AdminSEOSection } from '@/src/components/admin/AdminSEOSection';
import { useForm } from 'react-hook-form';

export function AdminBlog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const { register, handleSubmit, reset, setValue, watch } = useForm();
  const title = watch('title');

  // Auto-generate slug from title
  useEffect(() => {
    if (title && !editingPost) {
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setValue('slug', slug);
    }
  }, [title, setValue, editingPost]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false });
    
    if (error) console.error(error);
    else setPosts(data || []);
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setMessage(null);
    const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const payload = {
      ...data,
      slug,
      published_at: data.published_at || new Date().toISOString()
    };

    if (editingPost) {
      const { error } = await supabase
        .from('blog_posts')
        .update(payload)
        .eq('id', editingPost.id);
      
      if (error) {
        setMessage({ type: 'error', text: 'Failed to update: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Article updated successfully' });
        fetchPosts();
        closeModal();
      }
    } else {
      const { error } = await supabase
        .from('blog_posts')
        .insert([payload]);
      
      if (error) {
        setMessage({ type: 'error', text: 'Failed to create: ' + error.message });
      } else {
        setMessage({ type: 'success', text: 'Article published successfully' });
        fetchPosts();
        closeModal();
      }
    }
  };

  const deletePost = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setMessage({ type: 'success', text: 'Article deleted' });
      fetchPosts();
    } else {
      setMessage({ type: 'error', text: 'Delete failed: ' + error.message });
    }
  };

  const openModal = (post: any = null) => {
    setEditingPost(post);
    if (post) {
      Object.keys(post).forEach(key => setValue(key, post[key] ?? ''));
    } else {
      reset({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        cover_image_url: '',
        category: 'Development',
        reading_time: '5 min',
        author: 'Lumina Digital',
        published_at: new Date().toISOString().split('T')[0],
        status: 'published',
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
    setEditingPost(null);
    reset();
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-display font-bold">Blog / Insights</h3>
          <p className="text-white/40 text-sm mt-1">Manage articles and case studies.</p>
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
            Nieuw Artikel
          </button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
        <input 
          type="text"
          placeholder="Zoek artikelen..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-16 pr-8 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-white/20 italic">Laden...</div>
        ) : filteredPosts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass rounded-[2.5rem] border-white/5 overflow-hidden group flex flex-col"
          >
            <div className="aspect-video relative overflow-hidden bg-white/5">
              {post.cover_image_url ? (
                <img src={post.cover_image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon className="w-10 h-10 text-white/10" />
                </div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest",
                  post.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                )}>
                  {post.status}
                </span>
              </div>
            </div>
            
            <div className="p-8 flex-grow">
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
                {post.category}
              </div>
              <h4 className="font-bold text-lg mb-3 line-clamp-2">{post.title}</h4>
              <p className="text-white/40 text-xs line-clamp-3 mb-6 leading-relaxed italic">
                {post.excerpt}
              </p>
            </div>

            <div className="p-6 border-t border-white/5 flex items-center justify-between mt-auto bg-white/[0.01]">
              <div className="flex gap-2">
                <button onClick={() => openModal(post)} className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-primary hover:bg-primary/10 transition-all">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => deletePost(post.id)} className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-red-500 hover:bg-red-500/10 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <a href={`/insights/${post.slug}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-white transition-all">
                <Eye className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal} className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200]" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-10 glass p-10 rounded-[3rem] border-white/10 z-[201] overflow-y-auto w-full max-w-5xl mx-auto"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-display font-bold">{editingPost ? 'Edit' : 'Nieuw'} Artikel</h3>
                <button onClick={closeModal} className="p-3 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-8 h-8" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Title</label>
                    <input {...register('title', { required: true })} placeholder="e.g. The Future of AI in Web Development" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Slug</label>
                    <div className="relative">
                      <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input {...register('slug', { required: true })} className="w-full pl-14 pr-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Category</label>
                    <input {...register('category')} placeholder="e.g. AI, Design" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Author</label>
                    <input {...register('author')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Date</label>
                    <input type="date" {...register('published_at')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Read Time</label>
                    <input {...register('reading_time')} placeholder="5 min" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Cover Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input {...register('cover_image_url')} className="w-full pl-14 pr-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Excerpt (Introduction)</label>
                  <textarea {...register('excerpt')} rows={3} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Content (Markdown/HTML)</label>
                  <textarea {...register('content')} rows={15} className="w-full px-6 py-6 rounded-[2rem] glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono leading-relaxed" />
                </div>

                <AdminSEOSection register={register} watch={watch} setValue={setValue} />

                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20">
                  <p className="text-xs text-primary font-medium flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Visibility Note: Published articles appear on the public blog. Draft articles are hidden.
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

                <button type="submit" className="w-full py-6 bg-primary text-white rounded-3xl font-bold flex items-center justify-center gap-4 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                  <Check className="w-6 h-6" />
                  {editingPost ? 'Update Artikel' : 'Publiceer Artikel'}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
