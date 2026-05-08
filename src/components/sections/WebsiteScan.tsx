import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Search, Send, CheckCircle2, ShieldCheck, Zap, Smartphone, Layout, Target } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '@/src/lib/supabase';

type ScanFormData = {
  name: string;
  email: string;
  company: string;
  websiteUrl: string;
  focus: string;
};

export function WebsiteScan() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<ScanFormData>();

  const onSubmit = async (data: ScanFormData) => {
    setLoading(true);
    try {
      const { error } = await supabase.from('website_scan_requests').insert([{
        name: data.name,
        email: data.email,
        company: data.company,
        website_url: data.websiteUrl,
        notes: data.focus,
        status: 'new'
      }]);

      if (error) {
        console.error('Scan request error:', error);
        alert('Error sending request. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch (err) {
      console.error('Scan request error:', err);
      alert('Error sending request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const checkPoints = [
    { icon: Layout, label: 'Design & Structure' },
    { icon: Zap, label: 'Speed & Performance' },
    { icon: Smartphone, label: 'Mobile Experience' },
    { icon: Target, label: 'Conversion Flow' },
    { icon: ShieldCheck, label: 'Security Basics' },
    { icon: Search, label: 'SEO Fundamentals' },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass rounded-[3rem] border-white/5 overflow-hidden relative">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Content Side */}
            <div className="p-10 md:p-16 border-b lg:border-b-0 lg:border-r border-white/5">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                Request a free <span className="text-primary italic">website scan</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                Not every business knows what is wrong with their current website. 
                I'll perform a manual audit to show exactly where your site can be improved to perform better.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {checkPoints.map((point) => (
                  <div key={point.label} className="flex items-center gap-3 p-4 rounded-2xl glass border-white/5 bg-white/[0.02]">
                    <point.icon className="w-5 h-5 text-primary" />
                    <span className="text-xs font-bold text-white/80">{point.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Side */}
            <div className="p-10 md:p-16 bg-primary/[0.01]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
                  <p className="text-white/40 text-sm">I'll analyze your site and get back to you within 48 hours.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-primary text-sm font-bold uppercase tracking-widest hover:text-white transition-colors"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                      {...register('name', { required: true })}
                      placeholder="Name"
                      className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20 text-sm"
                    />
                    <input
                      {...register('email', { required: true })}
                      placeholder="Email"
                      className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                      {...register('company')}
                      placeholder="Company"
                      className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20 text-sm"
                    />
                    <input
                      {...register('websiteUrl', { required: true })}
                      placeholder="Current Website URL"
                      className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20 text-sm"
                    />
                  </div>
                  <textarea
                    {...register('focus')}
                    rows={3}
                    placeholder="What should I specifically look at? (e.g., Conversion, Mobile speed...)"
                    className="w-full px-6 py-4 rounded-3xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20 text-sm resize-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="w-full py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 group shadow-[0_20px_50px_-15px_rgba(59,130,246,0.3)] transition-all disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Request free scan'}
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
