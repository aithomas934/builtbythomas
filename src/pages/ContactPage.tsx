import { SEO } from '../components/SEO';
import { Contact } from '../components/sections/Contact';
import { FAQ } from '../components/sections/FAQ';
import { motion } from 'framer-motion';
import { useLanguage } from '@/src/lib/i18n';

export function ContactPage() {
  const { language } = useLanguage();

  return (
    <div className="pt-20">
      <SEO 
        title="Contact opnemen"
        description="Wil je een moderne website of webapp laten maken? Neem contact op met builtbythomas.nl en bespreek vrijblijvend de mogelijkheden voor jouw bedrijf."
      />
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic">
            {language === 'en' ? 'Get in touch' : 'Contact'}
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Ready to start a new project or just want to explore the possibilities?'
              : 'Klaar om een nieuw project te starten of wil je gewoon de mogelijkheden verkennen?'}
          </p>
        </div>
      </motion.section>
      <Contact />
      <FAQ />
    </div>
  );
}
