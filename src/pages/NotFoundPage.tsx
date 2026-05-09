import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search, MessageSquare } from 'lucide-react';
import { SEO } from '../components/SEO';
import { useLanguage } from '@/src/lib/i18n';

export function NotFoundPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-32 pb-20 px-6">
      <SEO 
        title="Pagina niet gevonden"
        robots="noindex, follow"
      />
      
      <div className="max-w-2xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12"
        >
          <h1 className="text-[12rem] font-display font-bold leading-none text-primary/10 select-none">404</h1>
          <div className="-mt-16 relative">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              {language === 'en' ? 'Oops! Page not found.' : 'Oeps! Pagina niet gevonden.'}
            </h2>
            <p className="text-white/60 text-lg max-w-md mx-auto leading-relaxed">
              {language === 'en' 
                ? "The page you are looking for might have been moved or doesn't exist anymore." 
                : "De pagina die je zoekt is mogelijk verplaatst of bestaat niet meer."}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <Link to="/" className="p-6 glass border-white/5 rounded-3xl hover:bg-white/5 transition-all text-left flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold mb-1">{language === 'en' ? 'Back Home' : 'Terug naar Home'}</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">{language === 'en' ? 'Our main entrance' : 'Onze hoofdingang'}</p>
            </div>
          </Link>

          <Link to="/work" className="p-6 glass border-white/5 rounded-3xl hover:bg-white/5 transition-all text-left flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:scale-110 group-hover:text-primary transition-transform">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold mb-1">{language === 'en' ? 'View Portfolio' : 'Bekijk Portfolio'}</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">{language === 'en' ? 'Discover my work' : 'Ontdek mijn werk'}</p>
            </div>
          </Link>

          <Link to="/services" className="p-6 glass border-white/5 rounded-3xl hover:bg-white/5 transition-all text-left flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:scale-110 group-hover:text-primary transition-transform">
              <ArrowLeft className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold mb-1">{language === 'en' ? 'Our Services' : 'Onze Diensten'}</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">{language === 'en' ? 'What we build' : 'Wat we bouwen'}</p>
            </div>
          </Link>

          <Link to="/contact" className="p-6 glass border-white/5 rounded-3xl hover:bg-white/5 transition-all text-left flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:scale-110 group-hover:text-primary transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold mb-1">{language === 'en' ? 'Contact' : 'Contact'}</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">{language === 'en' ? 'Speak with Thomas' : 'Spreek met Thomas'}</p>
            </div>
          </Link>
        </div>

        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-[0.2em] hover:tracking-[0.3em] transition-all"
        >
          {language === 'en' ? 'Take me home' : 'Breng me naar huis'}
          <ArrowLeft className="w-4 h-4 rotate-180" />
        </Link>
      </div>
    </div>
  );
}
