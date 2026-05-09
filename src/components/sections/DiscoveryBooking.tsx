import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { 
  Calendar, Clock, Check, 
  ArrowRight, X, Sparkles, 
  Video, Coffee, Zap
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/src/lib/i18n';

export function DiscoveryBooking() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('booking_requests').insert([formData]);
    if (!error) {
      setSubmitted(true);
      setTimeout(() => {
        setIsOpen(false);
        setSubmitted(false);
        setFormData({ name: '', email: '', company: '', message: '' });
      }, 3000);
    }
    setLoading(false);
  };

  return (
    <>
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="glass rounded-[4rem] p-12 md:p-20 border-white/5 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                {t('booking.title')} <span className="text-primary italic">{t('booking.title.accent')}</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                {t('booking.subtitle')}
              </p>
              
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{t('booking.duration')}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Video className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{t('booking.platform')}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{t('booking.type')}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={() => setIsOpen(true)}
                className="px-12 py-6 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-4 shadow-xl shadow-primary/30 hover:scale-105 transition-transform group"
              >
                {t('booking.cta')}
                <Calendar className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </button>
              <p className="text-[10px] text-center text-white/20 uppercase tracking-widest font-bold">
                {t('booking.status')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[500]" 
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="fixed inset-x-4 top-10 bottom-10 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[600px] glass p-10 md:p-16 rounded-[4rem] border-white/10 z-[501] overflow-y-auto"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 p-3 hover:bg-white/10 rounded-full transition-colors text-white/40"
              >
                <X className="w-6 h-6" />
              </button>

              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-8">
                    <Check className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4">{t('booking.success.title')}</h3>
                  <p className="text-white/40 leading-relaxed italic">
                    {t('booking.success.subtitle')}
                  </p>
                </div>
              ) : (
                <div className="space-y-10">
                  <div className="text-center">
                    <h3 className="text-3xl font-display font-bold mb-4">{t('booking.modal.title')} <span className="text-primary italic">{t('booking.modal.title.accent')}</span></h3>
                    <p className="text-white/40 text-sm italic">
                      {t('booking.modal.subtitle')}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">{t('booking.form.name')}</label>
                       <input 
                         required
                         value={formData.name}
                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                         className="w-full px-8 py-4 rounded-2xl glass border-white/10 focus:border-primary/50 outline-none text-sm transition-all"
                         placeholder={t('booking.form.name.placeholder')}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">{t('booking.form.email')}</label>
                       <input 
                         required
                         type="email"
                         value={formData.email}
                         onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                         className="w-full px-8 py-4 rounded-2xl glass border-white/10 focus:border-primary/50 outline-none text-sm transition-all"
                         placeholder={t('booking.form.email.placeholder')}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">{t('booking.form.company')}</label>
                       <input 
                         value={formData.company}
                         onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                         className="w-full px-8 py-4 rounded-2xl glass border-white/10 focus:border-primary/50 outline-none text-sm transition-all"
                         placeholder={t('booking.form.company.placeholder')}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">{t('booking.form.message')}</label>
                       <textarea 
                         rows={4}
                         value={formData.message}
                         onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                         className="w-full px-8 py-6 rounded-[2rem] glass border-white/10 focus:border-primary/50 outline-none text-sm resize-none transition-all"
                         placeholder={t('booking.form.message.placeholder')}
                       />
                    </div>

                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full py-6 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-4 shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                    >
                      {loading ? t('booking.form.sending') : t('booking.form.submit')}
                      <Zap className="w-6 h-6" />
                    </button>

                    <div className="flex justify-center items-center gap-6 pt-4">
                      <div className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-white/20">
                        <Coffee className="w-3 h-3" />
                        <span>{t('booking.feature.coffee')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-white/20">
                        <Zap className="w-3 h-3" />
                        <span>{t('booking.feature.focus')}</span>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

