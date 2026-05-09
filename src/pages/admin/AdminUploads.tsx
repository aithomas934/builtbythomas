import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useState, useRef } from 'react';
import { supabase } from '@/src/lib/supabase';
import { 
  Upload, 
  Trash2, 
  Copy, 
  Check, 
  FileImage, 
  Plus, 
  X, 
  Loader2, 
  Search, 
  Filter, 
  ExternalLink,
  Info,
  Calendar,
  Type,
  FileText,
  AlertCircle,
  Save,
  Layout
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { format } from 'date-fns';

type MediaType = 'all' | 'image' | 'video' | 'application';

interface MediaItem {
  id: string;
  created_at: string;
  file_name: string;
  original_file_name: string;
  file_url: string;
  file_path: string;
  file_type: string;
  file_size: number;
  title: string | null;
  alt_text: string | null;
  caption: string | null;
}

export function AdminUploads() {
  const [images, setImages] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<MediaType>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('media_library')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error(error);
    else setImages(data || []);
    setLoading(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setUploading(true);
    const files = Array.from(e.target.files) as File[];

    for (const file of files) {
      if (file.size > 10 * 1024 * 1024) { 
        alert(`${file.name} is too large (max 10MB)`);
        continue;
      }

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

        const { error: dbError } = await supabase.from('media_library').insert([{
          file_name: fileName,
          original_file_name: file.name,
          file_url: publicUrl,
          file_path: filePath,
          file_type: file.type,
          file_size: file.size,
          title: file.name.split('.')[0].replace(/[-_]/g, ' ')
        }]);

        if (dbError) throw dbError;
      } catch (err: any) {
        console.error('Upload failed:', err);
        alert(`Failed to upload ${file.name}: ${err.message || 'Unknown error'}`);
      }
    }

    setUploading(false);
    fetchImages();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const deleteImage = async (id: string, filePath: string) => {
    if (!window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) return;

    try {
      const { error: storageError } = await supabase.storage
        .from('website-images')
        .remove([filePath]);

      if (storageError) console.warn('Storage delete warning:', storageError);

      const { error: dbError } = await supabase
        .from('media_library')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      setImages(images.filter(img => img.id !== id));
      if (selectedItem?.id === id) setSelectedItem(null);
      setMessage({ type: 'success', text: 'Item deleted successfully' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      console.error('Delete failed:', err);
      setMessage({ type: 'error', text: 'Failed to delete item' });
    }
  };

  const updateMetadata = async (item: MediaItem) => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('media_library')
        .update({
          title: item.title,
          alt_text: item.alt_text,
          caption: item.caption
        })
        .eq('id', item.id);

      if (error) throw error;
      
      setImages(images.map(img => img.id === item.id ? item : img));
      setMessage({ type: 'success', text: 'Metadata updated' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      console.error('Update failed:', err);
      setMessage({ type: 'error', text: 'Failed to update metadata' });
    }
    setIsUpdating(false);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredImages = images.filter(img => {
    const matchesSearch = 
      (img.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (img.original_file_name || '').toLowerCase().includes(search.toLowerCase());
    
    const matchesType = filterType === 'all' || img.file_type.startsWith(filterType);
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-200px)]">
      {/* Main Content */}
      <div className="flex-1 space-y-8">
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search media..."
                className="w-full pl-12 pr-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
              />
            </div>
            
            <div className="flex items-center gap-1 p-1 glass rounded-2xl border-white/5 h-[46px]">
              {[
                { id: 'all', icon: Layout },
                { id: 'image', icon: FileImage },
                { id: 'video', icon: ExternalLink },
                { id: 'application', icon: FileText }
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setFilterType(type.id as MediaType)}
                  className={cn(
                    "p-2.5 rounded-xl transition-all",
                    filterType === type.id 
                      ? "bg-primary text-white shadow-lg" 
                      : "text-white/40 hover:text-white/60 hover:bg-white/5"
                  )}
                  title={`Filter by ${type.id}`}
                >
                  <type.icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleUpload} 
            multiple 
            accept="image/*,video/*,application/pdf" 
            className="hidden" 
          />
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            {message && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-medium",
                  message.type === 'success' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-red-500/10 border-red-500/20 text-red-500"
                )}
              >
                {message.type === 'success' ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                {message.text}
              </motion.div>
            )}
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex-1 md:flex-none px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-50"
            >
              {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
              {uploading ? 'Uploading...' : 'Add New'}
            </button>
          </div>
        </div>

        {/* Media Grid */}
        <div className="relative">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-white/20">
              <Loader2 className="w-8 h-8 animate-spin mb-4" />
              <p className="italic">Loading gallery...</p>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="py-20 glass rounded-[3rem] border-white/5 flex flex-col items-center justify-center text-white/20 gap-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                <FileImage className="w-8 h-8" />
              </div>
              <p className="italic">No media found matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
              {filteredImages.map((img) => (
                <motion.div
                  key={img.id}
                  layoutId={img.id}
                  onClick={() => setSelectedItem(img)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={cn(
                    "glass p-2 rounded-2xl border-white/5 group cursor-pointer transition-all duration-300",
                    selectedItem?.id === img.id ? "ring-2 ring-primary border-transparent bg-white/10" : "hover:bg-white/5 hover:border-white/10"
                  )}
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-black/40 relative">
                    {img.file_type.startsWith('image/') ? (
                      <img 
                        src={img.file_url} 
                        alt={img.alt_text || img.title || img.original_file_name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-white/20 group-hover:text-primary transition-colors">
                        <FileText className="w-8 h-8" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">{img.file_type.split('/')[1]}</span>
                      </div>
                    )}
                    <div className="absolute top-2 right-2 flex flex-col gap-2 scale-90 opacity-0 group-hover:opacity-100 transition-all group-hover:scale-100">
                      <button 
                        onClick={(e) => { e.stopPropagation(); copyToClipboard(img.file_url, img.id); }}
                        className="p-2 rounded-lg bg-black/60 hover:bg-primary text-white transition-all backdrop-blur-md"
                      >
                        {copiedId === img.id ? <Check className="w-3 h-3 text-white" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 px-1">
                    <p className="text-[10px] font-bold text-white/80 truncate mb-0.5">
                      {img.title || img.original_file_name}
                    </p>
                    <p className="text-[8px] text-white/20 uppercase tracking-widest flex items-center justify-between">
                      <span>{(img.file_size / 1024).toFixed(1)} KB</span>
                      <span>{format(new Date(img.created_at), 'dd MMM')}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detail Sidebar */}
      <AnimatePresence>
        {selectedItem && (
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-full lg:w-96 glass-dark rounded-[3rem] border-white/5 p-8 h-fit lg:sticky lg:top-8 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-8">
              <h4 className="flex items-center gap-2 font-display font-bold">
                <Info className="w-4 h-4 text-primary" />
                Media Details
              </h4>
              <button 
                onClick={() => setSelectedItem(null)}
                className="p-2 rounded-xl hover:bg-white/5 text-white/40 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-8">
              <div className="aspect-video rounded-2xl overflow-hidden bg-black/40 border border-white/5">
                {selectedItem.file_type.startsWith('image/') ? (
                  <img src={selectedItem.file_url} alt="" className="w-full h-full object-contain" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/20">
                    <FileText className="w-12 h-12" />
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Title</label>
                  <input 
                    value={selectedItem.title || ''} 
                    onChange={(e) => setSelectedItem({...selectedItem, title: e.target.value})}
                    className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Alternative Text</label>
                  <input 
                    value={selectedItem.alt_text || ''} 
                    onChange={(e) => setSelectedItem({...selectedItem, alt_text: e.target.value})}
                    placeholder="Describe for screen readers"
                    className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Caption</label>
                  <textarea 
                    value={selectedItem.caption || ''} 
                    onChange={(e) => setSelectedItem({...selectedItem, caption: e.target.value})}
                    rows={2}
                    className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/40">File name:</span>
                    <span className="text-white/80 font-mono text-[10px] truncate max-w-[200px]">{selectedItem.original_file_name}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/40">File type:</span>
                    <span className="text-white/80 font-mono text-[10px]">{selectedItem.file_type}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/40">Uploaded on:</span>
                    <span className="text-white/80 font-mono text-[10px]">{format(new Date(selectedItem.created_at), 'PPP')}</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => updateMetadata(selectedItem)}
                    disabled={isUpdating}
                    className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <SaveIcon className="w-4 h-4" />}
                    Save Info
                  </button>
                  <button
                    onClick={() => deleteImage(selectedItem.id, selectedItem.file_path)}
                    className="p-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-2xl transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <button
                  onClick={() => copyToClipboard(selectedItem.file_url, selectedItem.id)}
                  className="w-full py-4 glass border-white/5 hover:bg-white/5 text-white/60 rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-all"
                >
                  {copiedId === selectedItem.id ? (
                    <><Check className="w-4 h-4 text-emerald-400" /> Link Copied</>
                  ) : (
                    <><Copy className="w-4 h-4" /> Copy Direct Link</>
                  )}
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}

function SaveIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
      <polyline points="17 21 17 13 7 13 7 21" />
      <polyline points="7 3 7 8 15 8" />
    </svg>
  );
}
