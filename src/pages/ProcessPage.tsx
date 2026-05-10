import { SEO } from '../components/SEO';
import { Process } from '../components/sections/Process';
import { FAQ } from '../components/sections/FAQ';
import { FinalCTA } from '../components/sections/FinalCTA';
import { motion } from 'framer-motion';
import { useLanguage } from '@/src/lib/i18n';

export function ProcessPage() {
  const { language } = useLanguage();

  return (
    <div className="pt-20">
      <SEO 
        title="Mijn werkwijze voor jouw website"
        description="Ontdek hoe we samenwerken aan jouw nieuwe website of webapp. Van eerste gesprek tot livegang en support."
      />
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic">
            {language === 'en' ? 'My' : 'Mijn'} <span className="text-primary tracking-tight">{language === 'en' ? 'Process' : 'werkwijze'}</span>
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            {language === 'en' 
              ? 'A transparent and structured approach to building modern digital experiences.'
              : 'Een transparante en gestructureerde aanpak voor het bouwen van moderne digitale ervaringen.'}
          </p>
        </div>
      </motion.section>
      <Process />
      <FAQ />
      <FinalCTA />
    </div>
  );
}
