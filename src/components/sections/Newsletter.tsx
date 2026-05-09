import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Check, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/src/lib/i18n';

export function Newsletter() {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert([{ 
        email, 
        source: 'Footer/LeadMagnet',
        status: 'new'
      }]);

    if (!error) {
      setSubmitted(true);
      setEmail('');
    } else {
      console.error(error);
    }
    setIsSubmitting(false);
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto glass rounded-[4rem] p-12 md:p-20 border-white/5 relative overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-primary mb-6">
                <ShieldCheck className="w-4 h-4" />
                <span>{language === 'en' ? 'No Spam. Only Value.' : 'Geen Spam. Alleen Waarde.'}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">
                {language === 'en' ? 'Free' : 'Gratis'} <span className="text-primary NOT-italic">{language === 'en' ? 'Website Scan Checklist' : 'Website Scan Checklist'}</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-10">
                {language === 'en' 
                  ? 'Receive my personal checklist with the 10 critical points that a modern, high-conversion business website must meet.'
                  : 'Ontvang mijn persoonlijke checklist met de 10 kritieke punten waaraan een moderne, high-conversion bedrijfswebsite moet voldoen.'}
              </p>
              
              <ul className="space-y-4 mb-10">
                {(language === 'en' ? [
                  'Performance & Speed benchmarks',
                  'Mobile conversion optimization',
                  'Lead capture strategies',
                  'SEO basics for local businesses'
                ] : [
                  'Performance & Snelheid benchmarks',
                  'Mobiele conversie optimalisatie',
                  'Lead capture strategieën',
                  'SEO basics voor lokale ondernemers'
                ]).map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/40">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-primary/10 border border-primary/20 rounded-[2.5rem] p-12 text-center"
                >
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{language === 'en' ? 'Checklist is on its way!' : 'Checklist is onderweg!'}</h3>
                  <p className="text-white/60 text-sm italic">
                    {language === 'en' ? 'I have emailed the link to you. Good luck scanning!' : 'Ik heb de link naar je gemaild. Veel succes met scannen!'}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                    <input 
                      type="email"
                      required
                      placeholder={language === 'en' ? 'Your business email...' : 'Jouw zakelijke email...'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-16 pr-8 py-6 rounded-2xl glass border-white/10 focus:border-primary/50 outline-none text-base transition-all"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-6 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (language === 'en' ? 'Sending...' : 'Verzenden...') : (language === 'en' ? 'Send me the checklist' : 'Stuur mij de checklist')}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-[10px] text-center text-white/20 uppercase tracking-widest font-bold">
                    {language === 'en' ? 'Join 120+ entrepreneurs who already did a scan' : 'Sluit je aan bij 120+ ondernemers die al een scan deden'}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

