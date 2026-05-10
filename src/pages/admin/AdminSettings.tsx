import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { 
  Save, 
  Settings, 
  Palette, 
  Search, 
  Link as LinkIcon, 
  Layout,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useForm } from 'react-hook-form';

type TabType = 'general' | 'branding' | 'seo' | 'integrations' | 'footer';

export function AdminSettings() {
  const [activeTab, setActiveTab] = useState<TabType>('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .single();
    
    if (error && error.code !== 'PGRST116') {
      console.error(error);
    } else if (data) {
      reset(data);
    }
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setSaving(true);
    setMessage(null);
    
    const { error } = await supabase
      .from('site_settings')
      .upsert({ ...data, id: 1 });
    
    if (error) {
      setMessage({ type: 'error', text: 'Failed to save settings: ' + error.message });
    } else {
      setMessage({ type: 'success', text: 'Settings saved successfully' });
      setTimeout(() => setMessage(null), 3000);
    }
    setSaving(false);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'seo', label: 'SEO', icon: Search },
    { id: 'integrations', label: 'Integrations', icon: LinkIcon },
    { id: 'footer', label: 'Footer', icon: Layout },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-display font-bold">Site Settings</h3>
          <p className="text-white/40 text-sm mt-1">Manage global configuration and branding</p>
        </div>
        
        {message && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium",
              message.type === 'success' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-red-500/10 border-red-500/20 text-red-500"
            )}
          >
            {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {message.text}
          </motion.div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <aside className="lg:w-64 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={cn(
                "w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all",
                activeTab === tab.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-white/40 hover:text-white/60 hover:bg-white/5"
              )}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className="flex-1">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="glass p-8 md:p-10 rounded-[3rem] border-white/5">
              <AnimatePresence mode="wait">
                {activeTab === 'general' && (
                  <motion.div
                    key="general"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Site Name</label>
                        <input {...register('site_name')} placeholder="builtbythomas.nl" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Business Name</label>
                        <input {...register('business_name')} placeholder="builtbythomas" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Contact Email</label>
                        <input {...register('contact_email')} placeholder="hello@builtbythomas.nl" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Phone Number</label>
                        <input {...register('phone_number')} placeholder="+31 6 ..." className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Service Area</label>
                      <input {...register('service_area')} placeholder="Netherlands" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Short Business Description</label>
                      <textarea {...register('business_description')} rows={3} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm resize-none" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Default CTA Text</label>
                        <input {...register('cta_text')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Default CTA Link</label>
                        <input {...register('cta_link')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'branding' && (
                  <motion.div
                    key="branding"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Logo URL</label>
                      <input {...register('logo_url')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Favicon URL</label>
                        <input {...register('favicon_url')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Default OG Image URL</label>
                        <input {...register('og_image_url')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Primary Brand Color</label>
                        <div className="flex gap-3">
                          <input {...register('primary_color')} className="flex-1 px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                          <div className="w-12 h-12 rounded-xl border border-white/10" style={{ backgroundColor: 'var(--primary, #3b82f6)' }} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Accent Color</label>
                        <input {...register('accent_color')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Admin Display Name</label>
                      <input {...register('admin_display_name')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'seo' && (
                  <motion.div
                    key="seo"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Default SEO Title</label>
                      <input {...register('seo_title')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Default SEO Description</label>
                      <textarea {...register('seo_description')} rows={4} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm resize-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Canonical Base URL</label>
                      <input {...register('canonical_url')} placeholder="https://builtbythomas.nl" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Google Search Console Verification</label>
                        <input {...register('gsc_id')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Default Robots Setting</label>
                        <input {...register('robots_setting')} placeholder="index, follow" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'integrations' && (
                  <motion.div
                    key="integrations"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Cal.com Booking Link</label>
                      <input {...register('cal_link')} placeholder="https://cal.com/thomas/..." className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Google Analytics ID</label>
                        <input {...register('ga_id')} placeholder="G-XXXXXXXXXX" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Google Tag Manager ID</label>
                        <input {...register('gtm_id')} placeholder="GTM-XXXXXXX" className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Mailchimp / Brevo ID</label>
                      <input {...register('marketing_id')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'footer' && (
                  <motion.div
                    key="footer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Footer Short Description</label>
                      <textarea {...register('footer_description')} rows={3} className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm resize-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Copyright Text</label>
                      <input {...register('copyright_text')} placeholder="© 2026 builtbythomas. All rights reserved." className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                    </div>
                    
                    <div className="pt-4 border-t border-white/5 mt-4">
                      <h4 className="text-sm font-bold mb-4">Footer CTA Section</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Title</label>
                          <input {...register('footer_cta_title')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">CTA Text</label>
                          <input {...register('footer_cta_text')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Button Text</label>
                          <input {...register('footer_cta_btn_text')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Button Link</label>
                          <input {...register('footer_cta_btn_link')} className="w-full px-6 py-3 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 mt-4">
                      <h4 className="text-sm font-bold mb-4">Social Links</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input {...register('social_linkedin')} placeholder="LinkedIn URL" className="w-full px-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs" />
                        <input {...register('social_instagram')} placeholder="Instagram URL" className="w-full px-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs" />
                        <input {...register('social_facebook')} placeholder="Facebook URL" className="w-full px-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs" />
                        <input {...register('social_github')} placeholder="GitHub URL" className="w-full px-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs" />
                        <input {...register('social_x')} placeholder="X / Twitter URL" className="w-full px-6 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-5 bg-primary text-white rounded-[2rem] font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              {saving ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Settings
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
