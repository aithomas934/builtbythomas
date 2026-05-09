import { SEO } from '../components/SEO';
import { Work } from '../components/sections/Work';
import { FinalCTA } from '../components/sections/FinalCTA';
import { motion } from 'framer-motion';
import { useLanguage } from '@/src/lib/i18n';

export function WorkPage() {
  const { language, t } = useLanguage();

  return (
    <div className="pt-20">
      <SEO 
        title="Voorbeelden van websites en webapps"
        description="Bekijk voorbeelden van moderne websites, webapps, dashboards en digitale systemen gebouwd voor lokale bedrijven en automotive specialisten."
      />
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 transition-all">
            {t('work.title')} <span className="text-primary italic">{t('work.title.accent')}</span>
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            {language === 'en' 
              ? 'A diverse collection of digital products, focusing on performance, scalability, and high-end design.'
              : 'Een diverse collectie van digitale producten, met de focus op performance, schaalbaarheid en hoogwaardig design.'}
          </p>
        </div>
      </motion.section>
      <Work featuredOnly={false} showLink={false} hideHeader={true} />
      <FinalCTA />
    </div>
  );
}
