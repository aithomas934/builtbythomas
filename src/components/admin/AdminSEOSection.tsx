import React from 'react';
import { Search, Info, Eye, EyeOff, Link as LinkIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { UseFormRegister, UseFormWatch, UseFormSetValue } from 'react-hook-form';

interface AdminSEOSectionProps {
  register: UseFormRegister<any>;
  watch: UseFormWatch<any>;
  setValue: UseFormSetValue<any>;
}

export function AdminSEOSection({ register, watch, setValue }: AdminSEOSectionProps) {
  const seoTitle = watch('seo_title') || '';
  const seoDesc = watch('seo_description') || '';
  const noIndex = watch('no_index');

  return (
    <div className="space-y-8 pt-8 border-t border-white/5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-primary">
          <Search className="w-5 h-5" />
          <h4 className="font-bold text-sm uppercase tracking-widest">SEO & Search Optimization</h4>
        </div>
        <div 
          onClick={() => setValue('no_index', !noIndex)}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className={cn(
            "w-8 h-4 rounded-full relative transition-colors duration-300",
            noIndex ? "bg-red-500" : "bg-white/10"
          )}>
            <div className={cn(
              "absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all duration-300",
              noIndex ? "left-4.5" : "left-0.5"
            )} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
              {noIndex ? 'No-Index Active' : 'Indexable'}
            </span>
            {noIndex ? <EyeOff className="w-3 h-3 text-red-500" /> : <Eye className="w-3 h-3 text-white/20" />}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <div className="flex justify-between items-center ml-4">
            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">SEO Title</label>
            <span className={cn(
              "text-[9px] font-bold",
              seoTitle.length >= 50 && seoTitle.length <= 60 ? "text-emerald-500" : "text-white/20"
            )}>
              {seoTitle.length} / 60
            </span>
          </div>
          <input 
            {...register('seo_title')} 
            placeholder="Search engine title..." 
            className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm" 
          />
          <p className="text-[9px] text-white/20 ml-4 italic flex items-center gap-1">
            <Info className="w-2.5 h-2.5" /> Recommended: 50-60 characters.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center ml-4">
            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">SEO Description</label>
            <span className={cn(
              "text-[9px] font-bold",
              seoDesc.length >= 140 && seoDesc.length <= 160 ? "text-emerald-500" : "text-white/20"
            )}>
              {seoDesc.length} / 160
            </span>
          </div>
          <textarea 
            {...register('seo_description')} 
            rows={3} 
            placeholder="Meta description for search results..." 
            className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm resize-none" 
          />
          <p className="text-[9px] text-white/20 ml-4 italic flex items-center gap-1">
            <Info className="w-2.5 h-2.5" /> Recommended: 140-160 characters.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
            Canonical URL <span className="text-[8px] opacity-50">(Optional)</span>
          </label>
          <div className="relative">
            <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input {...register('canonical_url')} placeholder="https://..." className="w-full pl-14 pr-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
            Social Share Image <span className="text-[8px] opacity-50">(Recommended 1200x630)</span>
          </label>
          <input {...register('og_image_url')} placeholder="https://..." className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all text-sm font-mono" />
        </div>
      </div>
    </div>
  );
}
