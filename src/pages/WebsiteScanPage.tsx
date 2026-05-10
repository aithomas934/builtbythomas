import React from 'react';
import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';
import { WebsiteScan } from '../components/sections/WebsiteScan';
import { useLanguage } from '@/src/lib/i18n';

export function WebsiteScanPage() {
  const { language } = useLanguage();

  return (
    <div className="pt-20">
      <SEO 
        title="Gratis website scan aanvragen"
        description="Vraag een gratis website scan aan en ontdek waar jouw website beter kan scoren op snelheid, uitstraling, gebruiksvriendelijkheid en conversie."
      />
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 transition-all">
            {language === 'en' ? 'Free' : 'Gratis'} <span className="text-primary italic">{language === 'en' ? 'Website Scan' : 'Website Scan'}</span>
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Discover how your website performs and where you can win more customers.'
              : 'Ontdek hoe jouw website presteert en waar je meer klanten kunt winnen.'}
          </p>
        </div>
      </motion.section>
      <WebsiteScan />
    </div>
  );
}
