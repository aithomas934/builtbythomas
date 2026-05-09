import { SEO } from '../components/SEO';
import { Services } from '../components/sections/Services';
import { Security } from '../components/sections/Security';
import { FinalCTA } from '../components/sections/FinalCTA';
import { motion } from 'framer-motion';
import { useLanguage } from '@/src/lib/i18n';

export function ServicesPage() {
  const { language, t } = useLanguage();

  return (
    <div className="pt-20">
      {/* ... SEO component ... */}
      <SEO 
        title="Website of webapp laten maken voor jouw bedrijf"
        description="Van professionele bedrijfswebsites tot webapps met CMS, boekingssysteem of admin dashboard. builtbythomas.nl bouwt digitale oplossingen voor lokale bedrijven."
      />
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 transition-all">
            {t('services.title')} <span className="text-primary italic">{t('services.title.accent')}</span>
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            {language === 'en' 
              ? 'From strategic concept to technical execution—I build tools that make your business work smarter.'
              : 'Van strategisch concept tot technische uitvoering—ik bouw tools die jouw bedrijf slimmer laten werken.'}
          </p>
        </div>
      </motion.section>
      <Services hideHeader={true} />
      <Security />
      <FinalCTA />
    </div>
  );
}
