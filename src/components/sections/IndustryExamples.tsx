import { motion } from 'framer-motion';
import { 
  Eye, Utensils, Scissors, UserCircle, 
  Wrench, Car, Paintbrush, ArrowRight 
} from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function IndustryExamples() {
  const { t, language } = useLanguage();

  const industries = [
    {
      icon: Eye,
      name: language === 'en' ? 'For Opticians' : 'Voor Opticiens',
      desc: language === 'en' ? 'Modern website with integrated booking flow for eye tests and lens services.' : 'Moderne website met geïntegreerde boekingsflow voor oogtesten en lensservices.',
      features: language === 'en' 
        ? ['Eye test appointment form', 'Glasses service pages', 'Opening hours & location', 'Automatic confirmations']
        : ['Oogmeet-afspraakformulier', 'Bril-servicepagina\'s', 'Openingstijden & locatie', 'Automatische bevestigingen'],
      color: 'text-blue-400'
    },
    {
      icon: Utensils,
      name: language === 'en' ? 'For Restaurants' : 'Voor Restaurants',
      desc: language === 'en' ? 'Lively atmosphere with digital menus and table reservation requests.' : 'Levendige sfeer met digitale menu\'s en tafelreserveringsaanvragen.',
      features: language === 'en'
        ? ['Menu management', 'Reservation form', 'Mobile-first design', 'Atmosphere gallery']
        : ['Menubeheer', 'Reserveringsformulier', 'Mobile-first design', 'Sfeergalerij'],
      color: 'text-orange-400'
    },
    {
      icon: Scissors,
      name: language === 'en' ? 'For Salons' : 'Voor Salons',
      desc: language === 'en' ? 'Clean, elegant treatment overviews with automated appointment flows.' : 'Schone, elegante behandelingsoverzichten met geautomatiseerde afspraakflows.',
      features: language === 'en'
        ? ['Treatment overview', 'Booking form', 'Before/after gallery', 'Client intake flow']
        : ['Behandelingsoverzicht', 'Boekingsformulier', 'Voor/na galerij', 'Cliënt intake flow'],
      color: 'text-pink-400'
    },
    {
      icon: UserCircle,
      name: language === 'en' ? 'For Coaches' : 'Voor Coaches',
      desc: language === 'en' ? 'Professional platforms for experts to showcase their authority and manage client intake.' : 'Professionele platformen voor experts om hun autoriteit te tonen en cliëntintake te beheren.',
      features: language === 'en'
        ? ['Expertise showcasing', 'Session intake flow', 'Lead magnets / Guides', 'Testimonial grid']
        : ['Expertise tonen', 'Sessie intake flow', 'Lead magnets / Gidsen', 'Testimonial grid'],
      color: 'text-indigo-400'
    },
    {
      icon: Wrench,
      name: language === 'en' ? 'For Garages' : 'Voor Garages',
      desc: language === 'en' ? 'Practical tools for APK, maintenance, and service appointment requests.' : 'Praktische tools voor APK, onderhoud en reparatie-afspraakaanvragen.',
      features: language === 'en'
        ? ['Maintenance booking', 'APK requests', 'Repair quote form', 'Customer status portal']
        : ['Onderhoud boeken', 'APK aanvragen', 'Reparatie offerteformulier', 'Klantstatus portaal'],
      color: 'text-amber-400'
    },
    {
      icon: Car,
      name: language === 'en' ? 'For Car Dealers' : 'Voor Autodealers',
      desc: language === 'en' ? 'Premium inventory systems with detailed vehicle pages and lead management.' : 'Premium inventarissystemen met gedetailleerde voertuigpagina\'s en leadbeheer.',
      features: language === 'en'
        ? ['Inventory overview', 'Technical car specs', 'Engine audio player', 'Trade-in request']
        : ['Voorraadoverzicht', 'Technische specificaties', 'Motor audio speler', 'Inruilaanvraag'],
      color: 'text-blue-500'
    },
    {
      icon: Paintbrush,
      name: language === 'en' ? 'For Detailing Studios' : 'Voor Detailing Studio\'s',
      desc: language === 'en' ? 'Visual-heavy websites to showcase high-end automotive craftsmanship.' : 'Visueel sterke websites om high-end automotive vakmanschap te tonen.',
      features: language === 'en'
        ? ['Before/after slider', 'Service pakages', 'Project gallery', 'Project inquiry manager']
        : ['Voor/na slider', 'Servicepakketten', 'Projectgalerij', 'Projectaanvraag manager'],
      color: 'text-emerald-400'
    }
  ];

  return (
    <section className="py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">{t('industries.title')} <span className="text-primary italic">{t('industries.title.accent')}</span></h2>
          <p className="text-white/60 text-lg">
            {t('industries.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, idx) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-[2.5rem] border-white/5 relative group transition-all duration-500 hover:border-white/20"
            >
              <div className={`w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${industry.color}`}>
                <industry.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-3">{industry.name}</h3>
              <p className="text-white/40 text-sm mb-6 leading-relaxed">
                {industry.desc}
              </p>

              <div className="space-y-3 mb-8">
                {industry.features.map(f => (
                  <div key={f} className="flex items-center gap-3 text-xs text-white/60 group-hover:text-white/80 transition-colors">
                    <ArrowRight className="w-3 h-3 text-primary" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 rounded-full glass border-white/10 flex items-center justify-center text-primary group-hover:rotate-45 transition-transform">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
