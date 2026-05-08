import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useState, useRef } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Upload, Trash2, Copy, Check, FileImage, Plus, X, Loader2, Search } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function AdminUploads() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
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
      // 1. Validate
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is too large (max 5MB)`);
        continue;
      }
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} is not an image`);
        continue;
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      try {
        // 2. Upload to Storage
        const { error: uploadError, data: uploadData } = await supabase.storage
          .from('website-images')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        // 3. Get Public URL
        const { data: { publicUrl } } = supabase.storage
          .from('website-images')
          .getPublicUrl(filePath);

        // 4. Save to Media Library
        const { error: dbError } = await supabase.from('media_library').insert([{
          file_name: fileName,
          original_file_name: file.name,
          file_url: publicUrl,
          file_path: filePath,
          file_type: file.type,
          file_size: file.size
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
    if (!window.confirm('Are you sure you want to delete this image?')) return;

    try {
      // 1. Delete from Storage
      const { error: storageError } = await supabase.storage
        .from('website-images')
        .remove([filePath]);

      if (storageError) throw storageError;

      // 2. Delete from DB
      const { error: dbError } = await supabase
        .from('media_library')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      setImages(images.filter(img => img.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete image');
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredImages = images.filter(img => 
    img.original_file_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Upload Header */}
      <div className="flex flex-col md:row items-center justify-between gap-6">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search images..."
            className="w-full pl-12 pr-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
          />
        </div>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleUpload} 
          multiple 
          accept="image/*" 
          className="hidden" 
        />
        
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="w-full md:w-auto px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-50"
        >
          {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
          {uploading ? 'Uploading...' : 'Upload Images'}
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="py-20 text-center text-white/20 italic">Loading gallery...</div>
      ) : filteredImages.length === 0 ? (
        <div className="py-20 glass rounded-[2rem] border-white/5 text-center text-white/20 italic">
          No images found. Upload some to get started.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredImages.map((img) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-3 rounded-2xl border-white/5 group relative"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-black/40 mb-3 relative">
                <img 
                  src={img.file_url} 
                  alt={img.original_file_name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button 
                    onClick={() => copyToClipboard(img.file_url, img.id)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all shadow-lg backdrop-blur-md"
                    title="Copy URL"
                  >
                    {copiedId === img.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button 
                    onClick={() => deleteImage(img.id, img.file_path)}
                    className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-500 transition-all shadow-lg backdrop-blur-md"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="px-2">
                <p className="text-[10px] font-bold text-white/80 truncate mb-1" title={img.original_file_name}>
                  {img.original_file_name}
                </p>
                <p className="text-[8px] text-white/20 uppercase tracking-widest leading-none">
                  {(img.file_size / 1024).toFixed(1)} KB • {img.file_type.split('/')[1]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
