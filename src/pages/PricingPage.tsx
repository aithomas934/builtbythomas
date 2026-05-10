import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { Pricing } from '../components/sections/Pricing';
import { FinalCTA } from '../components/sections/FinalCTA';
import { FAQ } from '../components/sections/FAQ';
import { useLanguage } from '@/src/lib/i18n';

export function PricingPage() {
  const { language } = useLanguage();

  return (
    <div className="pt-32">
      <SEO 
        title="Tarieven en pakketten voor websites"
        description="Duidelijke tarieven voor moderne websites en webapps. Bekijk de mogelijkheden voor jouw bedrijf, van pakketten tot maatwerk oplossingen."
      />
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-6 mb-20 text-center"
      >
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
          {language === 'en' ? 'Pricing and packages for' : 'Tarieven en pakketten voor'} <br />
          <span className="text-primary italic">{language === 'en' ? 'your website' : 'jouw website'}</span>
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          {language === 'en'
            ? 'High-end digital solutions tailored to your business needs. No hidden costs, just clear value and exceptional delivery.'
            : 'Hoogwaardige digitale oplossingen afgestemd op jouw bedrijfsbehoeften. Geen verborgen kosten, alleen duidelijke waarde en uitzonderlijke uitvoering.'}
        </p>
      </motion.section>

      <Pricing />
      <FAQ />
      <FinalCTA />
    </div>
  );
}
