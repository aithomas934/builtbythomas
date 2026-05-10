import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Eye, Utensils, Scissors, Store, Briefcase, 
  Dumbbell, GraduationCap, Car, Shield, 
  Wrench, Sparkles, Zap, Building2, Paintbrush,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function WhoIBuildFor() {
  const { language } = useLanguage();
  
  const targets = [
    { 
      name: language === 'en' ? 'Opticians' : 'Opticiens', 
      icon: Eye, 
      desc: language === 'en' ? 'Professional sites with eye-test booking flows.' : 'Professionele sites met oogmeet-boeking flows.' 
    },
    { 
      name: language === 'en' ? 'Restaurants' : 'Restaurants', 
      icon: Utensils, 
      desc: language === 'en' ? 'Lively menus and table reservation systems.' : 'Levendige menu\'s en tafelreserveringssystemen.' 
    },
    { 
      name: language === 'en' ? 'Salons' : 'Salons', 
      icon: Scissors, 
      desc: language === 'en' ? 'Elegant service pages and online booking.' : 'Elegante servicepagina\'s en online boeken.' 
    },
    { 
      name: language === 'en' ? 'Local Stores' : 'Lokale Winkels', 
      icon: Store, 
      desc: language === 'en' ? 'Brand-focused websites for physical locations.' : 'Merkgerichte websites voor fysieke locaties.' 
    },
    { 
      name: language === 'en' ? 'Boutiques' : 'Boutiques', 
      icon: Briefcase, 
      desc: language === 'en' ? 'Premium brand presentation for fashion labels.' : 'Premium merkpresentatie voor modelabels.' 
    },
    { 
      name: language === 'en' ? 'Personal Trainers' : 'Personal Trainers', 
      icon: Dumbbell, 
      desc: language === 'en' ? 'Booking and client conversion platforms.' : 'Boekings- en klantenconversieplatformen.' 
    },
    { 
      name: language === 'en' ? 'Coaches' : 'Coaches', 
      icon: GraduationCap, 
      desc: language === 'en' ? 'Authority-building sites with intake forms.' : 'Autoriteitsopbouwende sites met intakeformulieren.' 
    },
    { 
      name: language === 'en' ? 'Garages' : 'Garages', 
      icon: Wrench, 
      desc: language === 'en' ? 'APK, repair, and maintenance appointment tools.' : 'APK, reparatie- en onderhoudsafspraaktools.' 
    },
    { 
      name: language === 'en' ? 'Car Dealers' : 'Autodealers', 
      icon: Car, 
      desc: language === 'en' ? 'High-end inventory and lead generation systems.' : 'High-end inventaris- en leadgeneratiesystemen.' 
    },
    { 
      name: language === 'en' ? 'Detailing Centers' : 'Detailing Centers', 
      icon: Shield, 
      desc: language === 'en' ? 'Visual project galleries and quote flows.' : 'Visuele projectgalerijen en offerteflows.' 
    },
    { 
      name: language === 'en' ? 'Wrapping Studios' : 'Wrapping Studio\'s', 
      icon: Paintbrush, 
      desc: language === 'en' ? 'Before/after sliders and service packages.' : 'Voor/na sliders en servicepakketten.' 
    },
    { 
      name: language === 'en' ? 'Small Brands' : 'Kleine Merken', 
      icon: Zap, 
      desc: language === 'en' ? 'Modern digital identities for emerging brands.' : 'Moderne digitale identiteiten voor opkomende merken.' 
    },
    { 
      name: language === 'en' ? 'Startups' : 'Startups', 
      icon: Building2, 
      desc: language === 'en' ? 'Scalable technical foundations for new ventures.' : 'Schaalbare technische fundamenten voor nieuwe ondernemingen.' 
    },
    { 
      name: language === 'en' ? 'Entrepreneurs' : 'Ondernemers', 
      icon: Sparkles, 
      desc: language === 'en' ? 'Clear, Conversion-focused personal platforms.' : 'Duidelijke, conversiegerichte persoonlijke platformen.' 
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            {language === 'en' ? 'Who I' : 'Voor wie ik'} <span className="text-primary italic">{language === 'en' ? 'build for' : 'bouw'}</span>
          </h2>
          <p className="text-white/60 text-lg">
            {language === 'en' 
              ? 'Whether you run a local clinic, a restaurant, or an automotive center—I build tools that fit your business.' 
              : 'Of je nu een lokale kliniek, een restaurant of een autocentrum runt—ik bouw tools die bij jouw bedrijf passen.'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {targets.map((target, idx) => (
            <motion.div
              key={target.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-3xl border-white/5 flex flex-col items-center text-center group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                <target.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm mb-2">{target.name}</h4>
              <p className="text-[10px] text-white/40 leading-relaxed max-w-[140px]">
                {target.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            to="/industries" 
            className="inline-flex items-center gap-3 px-8 py-4 glass border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all group"
          >
            {language === 'en' ? 'Explore all industry solutions' : 'Ontdek alle branche-oplossingen'}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
