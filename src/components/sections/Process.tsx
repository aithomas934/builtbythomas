import { motion } from 'framer-motion';
import { Search, Map, PenTool, Code2, ShieldCheck, Rocket, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function Process() {
  const { language } = useLanguage();

  const steps = [
    { 
      title: language === 'en' ? 'Discovery' : 'Ontdekking', 
      desc: language === 'en' ? 'Analysis of your business, goals, and customer needs.' : 'Analyse van je bedrijf, doelen en klantbehoeften.', 
      icon: Search,
      color: 'text-blue-400'
    },
    { 
      title: language === 'en' ? 'Structure' : 'Structuur', 
      desc: language === 'en' ? 'Mapping architecture, features, and optimal user flow.' : 'Architectuur, functies en optimale gebruikersflow in kaart brengen.', 
      icon: Map,
      color: 'text-indigo-400'
    },
    { 
      title: language === 'en' ? 'Design' : 'Ontwerp', 
      desc: language === 'en' ? 'Visual identity with a modern, brand-focused style.' : 'Visuele identiteit met een moderne, merkgerichte stijl.', 
      icon: PenTool,
      color: 'text-purple-400'
    },
    { 
      title: language === 'en' ? 'Build' : 'Bouw', 
      desc: language === 'en' ? 'Clean code development with motion and responsiveness.' : 'Ontwikkeling met schone code, beweging en responsiviteit.', 
      icon: Code2,
      color: 'text-cyan-400'
    },
    { 
      title: language === 'en' ? 'Security' : 'Security', 
      desc: language === 'en' ? 'Verification for speed, usability, and defensive logic.' : 'Verificatie op snelheid, bruikbaarheid en defensieve logica.', 
      icon: ShieldCheck,
      color: 'text-emerald-400'
    },
    { 
      title: language === 'en' ? 'Launch' : 'Lancering', 
      desc: language === 'en' ? 'Your project goes live and starts working for you.' : 'Je project gaat live en begint voor je te werken.', 
      icon: Rocket,
      color: 'text-orange-400'
    },
    { 
      title: language === 'en' ? 'Improve' : 'Verbetering', 
      desc: language === 'en' ? 'Refinement based on performance and new data.' : 'Verfijning op basis van prestaties en nieuwe data.', 
      icon: TrendingUp,
      color: 'text-rose-400'
    },
  ];

  return (
    <section id="process" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            {language === 'en' ? 'The engineering' : 'De engineering'} <span className="text-primary italic">{language === 'en' ? 'flow' : 'flow'}</span>
          </h2>
          <p className="text-white/60 text-lg">
            {language === 'en' 
              ? 'A structured, transparent approach to turning abstract ideas into robust digital products.'
              : 'Een gestructureerde, transparante aanpak om abstracte ideeën om te zetten in robuuste digitale producten.'}
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
            {steps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group"
              >
                <div className="glass p-6 rounded-3xl border-white/5 group-hover:border-primary/30 transition-all duration-500 h-full flex flex-col items-center text-center">
                  <div className={`w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${step.color}`}>
                    <step.icon className="w-7 h-7" />
                  </div>
                  
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-dark border border-white/10 text-[10px] font-bold uppercase tracking-tighter text-white/40 group-hover:text-primary transition-colors">
                    {language === 'en' ? 'Step' : 'Stap'} {idx + 1}
                  </div>

                  <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                
                {/* Connector dot for large screens */}
                <div className="absolute top-1/2 left-full -translate-y-1/2 -ml-2 z-10 hidden lg:block last:hidden">
                  <div className="w-4 h-4 rounded-full bg-dark border-2 border-white/10 group-hover:border-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
