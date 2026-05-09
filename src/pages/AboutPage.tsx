import { SEO } from '../components/SEO';
import { About } from '../components/sections/About';
import { Testimonials } from '../components/sections/Testimonials';
import { FinalCTA } from '../components/sections/FinalCTA';
import { motion } from 'framer-motion';
import { useLanguage } from '@/src/lib/i18n';

export function AboutPage() {
  const { language } = useLanguage();

  return (
    <div className="pt-20">
      <SEO 
        title="Over builtbythomas.nl"
        description="Leer meer over de filosofie achter builtbythomas.nl en hoe ik moderne, snelle en hoogwaardige digitale oplossingen bouw voor lokale ondernemers."
      />
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic">
            {language === 'en' ? 'About' : 'Over builtbythomas.nl'}
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            {language === 'en' 
              ? 'The philosophy behind builtbythomas.nl—where logic meets high-end digital design.'
              : 'De filosofie achter builtbythomas.nl—waar logica en hoogwaardig digitaal design samenkomen.'}
          </p>
        </div>
      </motion.section>
      <About />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
