import { motion } from 'framer-motion';
import { Monitor, Cpu, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function WebsiteVsWebapp() {
  const { language } = useLanguage();

  return (
    <section className="py-32 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">
              {language === 'en' ? 'Website or webapp?' : 'Website of webapp?'}
            </h2>
            <p className="text-white/60 text-lg italic">
              {language === 'en' 
                ? '“A website explains your business. A webapp helps your business work.”'
                : '“Een website legt je bedrijf uit. Een webapp helpt je bedrijf werken.”'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Website Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[3rem] border-white/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl" />
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8">
                <Monitor className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-6">Website</h3>
              <p className="text-white/60 mb-8 leading-relaxed">
                {language === 'en' 
                  ? 'For businesses that want to present their services, story, location, opening hours and brand professionally online.'
                  : 'Voor bedrijven die hun diensten, verhaal, locatie, openingstijden en merk professioneel online willen presenteren.'}
              </p>
              <ul className="space-y-4">
                {(language === 'en' 
                  ? ['Brand Presentation', 'Service Pages', 'Contact Details', 'Location & Hours', 'Authority Building']
                  : ['Merk Presentatie', 'Service Pagina\'s', 'Contactgegevens', 'Locatie & Tijden', 'Autoriteit Opbouwen']
                ).map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Webapp Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[3rem] border-primary/20 relative overflow-hidden bg-primary/[0.02]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl" />
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white mb-8 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <Cpu className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-6">Webapp</h3>
              <p className="text-white/60 mb-8 leading-relaxed">
                {language === 'en' 
                  ? 'For businesses that want customers or staff to actually do something online, such as book, manage, or track data.'
                  : 'Voor bedrijven die willen dat klanten of personeel daadwerkelijk iets online doen, zoals boeken, beheren of data bijhouden.'}
              </p>
              <ul className="space-y-4">
                {(language === 'en' 
                  ? ['Booking Systems', 'Client Portals', 'Automotive Inventory', 'Lead Dashboards', 'Internal Tools']
                  : ['Boekingssystemen', 'Klantenportalen', 'Automotive Voorraad', 'Lead Dashboards', 'Interne Tools']
                ).map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
