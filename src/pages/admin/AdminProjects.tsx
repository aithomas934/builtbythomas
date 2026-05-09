import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useState, useRef } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Plus, Search, Edit2, Trash2, Eye, EyeOff, GripVertical, X, Check, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { AdminSEOSection } from '@/src/components/admin/AdminSEOSection';
import { useForm } from 'react-hook-form';

export function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, reset, setValue, watch } = useForm();
  
  const featuredImageUrl = watch('featured_image_url');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true });
    
    if (error) console.error(error);
    else setProjects(data || []);
    setLoading(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('File too large (max 5MB)');
      return;
    }

    setUploading(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      const { error: uploadError } = await supabase.storage
        .from('website-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('website-images')
        .getPublicUrl(filePath);

      // Save to media library table first for general visibility
      await supabase.from('media_library').insert([{
        file_name: fileName,
        original_file_name: file.name,
        file_url: publicUrl,
        file_path: filePath,
        file_type: file.type,
        file_size: file.size
      }]);

      setValue('featured_image_url', publicUrl);
    } catch (err: any) {
      console.error('Upload failed:', err);
      alert(`Upload failed: ${err.message || 'Unknown error'}`);
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data: any) => {
    const slug = data.slug || data.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    const payload = {
      ...data,
      slug,
      tags: typeof data.tags === 'string' ? data.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : data.tags,
      tech_stack: typeof data.tech_stack === 'string' ? data.tech_stack.split(',').map((t: string) => t.trim()).filter(Boolean) : data.tech_stack,
      features: typeof data.features === 'string' ? data.features.split('\n').map((f: string) => f.trim()).filter(Boolean) : data.features,
      gallery_images: typeof data.gallery_images === 'string' ? data.gallery_images.split('\n').map((url: string) => url.trim()).filter(Boolean) : data.gallery_images,
      featured: !!data.featured,
      sort_order: parseInt(data.sort_order) || 0
    };

    if (editingProject) {
      const { error } = await supabase.from('projects').update(payload).eq('id', editingProject.id);
      if (!error) fetchProjects();
    } else {
      const { error } = await supabase.from('projects').insert([payload]);
      if (!error) fetchProjects();
    }
    closeModal();
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    const { error } = await supabase.from('projects').update({ status: newStatus }).eq('id', id);
    if (!error) fetchProjects();
  };

  const deleteProject = async (id: string) => {
    if (!window.confirm('Delete this project?')) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) fetchProjects();
  };

  const openModal = (project: any = null) => {
    setEditingProject(project);
    if (project) {
      Object.keys(project).forEach(key => {
        if (key === 'tags') setValue('tags', project.tags?.join(', ') || '');
        else if (key === 'tech_stack') setValue('tech_stack', project.tech_stack?.join(', ') || '');
        else if (key === 'features') setValue('features', project.features?.join('\n') || '');
        else if (key === 'gallery_images') setValue('gallery_images', project.gallery_images?.join('\n') || '');
        else setValue(key, project[key] ?? '');
      });
    } else {
      reset({
        title: '',
        slug: '',
        label: '',
        project_type: 'Business website',
        business_type: '',
        status: 'published',
        tags: '',
        tech_stack: '',
        features: '',
        problem: '',
        solution: '',
        result: '',
        featured: true,
        featured_image_url: '',
        gallery_images: '',
        sort_order: 0,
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
    setEditingProject(null);
    reset();
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-12 pr-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
          />
        </div>
        <button 
          onClick={() => openModal()}
          className="w-full md:w-auto px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          Add Project
        </button>
      </div>

      {/* Projects Grid/List */}
      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="py-20 text-center text-white/20 italic">Loading projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-20 glass rounded-[2rem] border-white/5 text-center text-white/20 italic">No projects found.</div>
        ) : (
          filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass p-6 rounded-[2rem] border-white/5 flex items-center justify-between group hover:bg-white/[0.02] transition-all"
            >
              <div className="flex items-center gap-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20">
                  <GripVertical className="w-5 h-5" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-primary/10 overflow-hidden border border-white/5">
                  {project.featured_image_url ? (
                    <img src={project.featured_image_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-primary/40"><Plus className="w-6 h-6" /></div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-bold text-lg">{project.title}</h4>
                    <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[8px] font-bold uppercase tracking-widest text-primary">{project.project_type}</span>
                  </div>
                  <p className="text-xs text-white/40 font-mono">/{project.slug}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="hidden md:flex gap-2">
                  {project.tags?.slice(0, 2).map((tag: string) => (
                    <span key={tag} className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] text-white/40">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-col items-end">
                  <button 
                    onClick={() => toggleStatus(project.id, project.status)}
                    className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all flex items-center gap-2",
                      project.status === 'published' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-white/5 text-white/40 border-white/10 hover:text-white"
                    )}
                  >
                    {project.status === 'published' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {project.status}
                  </button>
                  {project.featured && (
                    <span className="text-[9px] font-bold text-primary italic mt-1 uppercase tracking-tighter">★ Featured</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openModal(project)} className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-primary hover:bg-primary/10 transition-all border border-transparent hover:border-primary/20">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteProject(project.id)} className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-red-500 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]" 
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-6 top-10 bottom-10 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[800px] glass p-10 rounded-[3rem] border-white/10 z-[201] overflow-y-auto custom-scrollbar"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-display font-bold">{editingProject ? 'Edit' : 'New'} Project</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Image Upload Selection */}
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Featured Image</label>
                  <div className="flex gap-6 items-start">
                    <div className="w-40 h-40 rounded-3xl bg-white/5 border border-white/10 overflow-hidden relative group">
                      {featuredImageUrl ? (
                        <img src={featuredImageUrl} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-white/10">
                          <ImageIcon className="w-10 h-10 mb-2" />
                          <span className="text-[10px]">No image</span>
                        </div>
                      )}
                      
                      {uploading && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                          <Loader2 className="w-8 h-8 text-primary animate-spin" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-grow space-y-4">
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageUpload} 
                        className="hidden" 
                        accept="image/*"
                      />
                      <div className="flex gap-3">
                        <button 
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          {featuredImageUrl ? 'Change Image' : 'Upload Image'}
                        </button>
                        {featuredImageUrl && (
                          <button 
                            type="button"
                            onClick={() => setValue('featured_image_url', '')}
                            className="px-6 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl text-xs font-bold text-red-500 transition-all"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/20">Or paste image URL</label>
                        <input 
                          {...register('featured_image_url')}
                          className="w-full px-4 py-2 rounded-xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-[10px] font-mono"
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Title</label>
                    <input {...register('title', { required: true })} placeholder="e.g. Modern Car Dealer Platform" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Slug</label>
                    <input {...register('slug', { required: true })} placeholder="modern-car-dealer-platform" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Project Label</label>
                    <input {...register('label')} placeholder="e.g. Full-stack Webapp" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Sort Order</label>
                    <input type="number" {...register('sort_order')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Project Category</label>
                    <select {...register('project_type')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm appearance-none cursor-pointer">
                      {[
                        'Business website', 'Interactive website', 'Booking system', 
                        'Webapp', 'CMS/admin portal', 'Automotive website', 
                        'Automotive inventory system', 'Garage appointment system', 'Website redesign'
                      ].map(t => <option key={t} value={t} className="bg-dark">{t}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Business Type</label>
                    <input {...register('business_type')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Short Description</label>
                  <textarea {...register('short_description')} rows={2} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Long Case Study (Full text)</label>
                  <textarea {...register('long_description')} rows={5} className="w-full px-6 py-4 rounded-3xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Tags (Comma separated)</label>
                    <input {...register('tags')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Tech Stack (Comma separated)</label>
                    <input {...register('tech_stack')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Client Type</label>
                    <input {...register('client_type')} placeholder="e.g. MKB / Lokale ondernemer" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Project Year</label>
                    <input {...register('project_year')} placeholder="2024" className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">The Challenge (Problem)</label>
                    <textarea {...register('problem')} rows={4} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">The Work (Solution)</label>
                    <textarea {...register('solution')} rows={4} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">The Impact (Result)</label>
                  <textarea {...register('result')} rows={3} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Key Features (One per line)</label>
                  <textarea {...register('features')} rows={4} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Live Demo URL</label>
                    <input {...register('live_demo_url')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Case Study URL</label>
                    <input {...register('case_study_url')} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Gallery Image URLs (One URL per line)</label>
                  <textarea {...register('gallery_images')} rows={4} placeholder="https://...&#10;https://..." className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none font-mono" />
                </div>

                <AdminSEOSection register={register} watch={watch} setValue={setValue} />

                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20">
                  <p className="text-xs text-primary font-medium flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Visibility Note: Featured projects appear on the homepage. All published projects appear on the Work page.
                  </p>
                </div>

                <div className="flex items-center gap-10 p-6 glass border-white/5 rounded-3xl">
                  <div 
                    onClick={() => setValue('status', watch('status') === 'published' ? 'draft' : 'published')}
                    className="flex items-center gap-4 cursor-pointer group"
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                      watch('status') === 'published' ? "bg-emerald-500/20 text-emerald-500" : "bg-white/5 text-white/20 group-hover:bg-white/10"
                    )}>
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold">Publish instantly</p>
                      <p className="text-[10px] text-white/40 italic">Visible on website immediately</p>
                    </div>
                    <input type="checkbox" className="hidden" checked={watch('status') === 'published'} readOnly />
                  </div>

                  <div 
                    onClick={() => setValue('featured', !watch('featured'))}
                    className="flex items-center gap-4 cursor-pointer group"
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                      watch('featured') ? "bg-primary/20 text-primary" : "bg-white/5 text-white/20 group-hover:bg-white/10"
                    )}>
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold">Featured Project</p>
                      <p className="text-[10px] text-white/40 italic">Show on homepage</p>
                    </div>
                    <input type="checkbox" className="hidden" checked={watch('featured')} readOnly />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20"
                >
                  {editingProject ? 'Update Project' : 'Create Project'}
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
