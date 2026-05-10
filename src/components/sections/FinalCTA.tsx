import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/lib/i18n';

export function FinalCTA() {
  const { language } = useLanguage();

  return (
    <section className="py-32">
      <div className="container mx-auto px-6">
        <div className="relative glass rounded-[4rem] p-12 md:p-24 overflow-hidden border-primary/20">
          {/* Background visuals */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent -z-10" />
          <motion.div
             animate={{ 
               rotate: 360,
               scale: [1, 1.2, 1]
             }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute -top-24 -right-24 w-96 h-96 border border-white/5 rounded-full"
          />

          <div className="max-w-3xl relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
              {language === 'en' ? 'Ready to build something' : 'Klaar om iets te bouwen dat'} <span className="text-primary italic">{language === 'en' ? 'better' : 'beter'}</span> {language === 'en' ? 'than a template?' : 'is dan een template?'}
            </h2>
            <p className="text-white/60 text-lg md:text-xl mb-12 leading-relaxed">
              {language === 'en' 
                ? 'Whether you need a modern website, booking system, dashboard, admin portal or automotive inventory system, builtbythomas.nl can help turn the idea into a clean, modern and practical online experience.'
                : 'Of je nu een moderne website, boekingssysteem, dashboard, admin portaal of automotive voorraadsysteem nodig hebt, builtbythomas.nl kan helpen de gedachte om te zetten in een schone, moderne en praktische online ervaring.'}
            </p>
            
            <div className="flex flex-col sm:row items-center gap-6">
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-10 py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-shadow shadow-[0_0_40px_-5px_rgba(59,130,246,0.5)]"
                >
                  {language === 'en' ? 'Start a project' : 'Start een project'}
                  <ArrowUpRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <a href="mailto:info@builtbythomas.nl" className="text-white/80 font-bold hover:text-white transition-colors underline underline-offset-8">
                {language === 'en' ? 'Send an email' : 'Stuur een e-mail'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
