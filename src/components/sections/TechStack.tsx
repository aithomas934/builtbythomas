import { motion } from 'framer-motion';
import { 
  Zap, Shield, Cpu, RefreshCw, 
  Layers, Lock, Smartphone, Globe
} from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function TechStack() {
  const { language } = useLanguage();

  const technologies = [
    { 
      name: 'React 18', 
      icon: Zap, 
      desc: language === 'en' ? 'Lightning fast user interfaces with modern reactive patterns.' : 'Razendsnelle gebruikersinterfaces met moderne reactieve patronen.' 
    },
    { 
      name: 'TypeScript', 
      icon: Shield, 
      desc: language === 'en' ? 'Robust, type-safe code that prevents errors before they happen.' : 'Robuuste, type-safe code die fouten voorkomt voordat ze gebeuren.' 
    },
    { 
      name: 'Supabase', 
      icon: Layers, 
      desc: language === 'en' ? 'Enterprise-grade database and authentication infrastructure.' : 'Enterprise-grade database- en authenticatie-infrastructuur.' 
    },
    { 
      name: 'Vite', 
      icon: Cpu, 
      desc: language === 'en' ? 'Next-generation frontend tooling for instant development and builds.' : 'Next-generation frontend tooling voor directe ontwikkeling en builds.' 
    },
    { 
      name: 'Tailwind CSS', 
      icon: Smartphone, 
      desc: language === 'en' ? 'Utility-first styling for perfectly responsive and custom designs.' : 'Utility-first styling voor perfect responsieve en maatwerk ontwerpen.' 
    },
    { 
      name: 'Framer Motion', 
      icon: RefreshCw, 
      desc: language === 'en' ? 'Fluid, high-end animations that bring the interface to life.' : 'Vloeiende, hoogwaardige animaties die de interface tot leven brengen.' 
    },
    { 
      name: 'Vercel', 
      icon: Globe, 
      desc: language === 'en' ? 'Global edge network for sub-second page loads everywhere.' : 'Wereldwijd edge-netwerk voor razendsnelle laadtijden, overal.' 
    },
    { 
      name: 'GitHub', 
      icon: Lock, 
      desc: language === 'en' ? 'Version control and automated deployment pipelines.' : 'Versiebeheer en geautomatiseerde deployment pijplijnen.' 
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            {language === 'en' ? 'Engineered with' : 'Gebouwd met'} <span className="text-primary italic">{language === 'en' ? 'precision' : 'precisie'}</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            {language === 'en' 
              ? "I don't use dated templates or heavy page builders. Every project is built with the same modern tech stack used by world-class tech companies."
              : "Ik gebruik geen verouderde templates of zware page builders. Elk project wordt gebouwd met dezelfde moderne tech-stack die door wereldwijde techbedrijven wordt gebruikt."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-[2.5rem] border-white/5 group hover:bg-white/[0.03] transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                <tech.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-3">{tech.name}</h3>
              <p className="text-xs text-white/40 leading-relaxed font-medium">
                {tech.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-10 glass rounded-[3rem] border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h4 className="text-xl font-bold mb-2">
              {language === 'en' ? 'The Business Benefit' : 'Het Zakelijke Voordeel'}
            </h4>
            <p className="text-sm text-white/60 leading-relaxed">
              {language === 'en' 
                ? "Modern tech means your website loads faster, stays secure, and ranks better on Google. But most importantly, it gives your brand the premium feel it deserves."
                : "Moderne technologie betekent dat je website sneller laadt, veilig blijft en beter scoort in Google. Maar nog belangrijker: het geeft je merk de premium uitstraling die het verdient."}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="px-4 py-2 rounded-full glass border-white/10 text-[10px] font-bold uppercase tracking-widest text-primary">
              99+ Performance
            </div>
            <div className="px-4 py-2 rounded-full glass border-white/10 text-[10px] font-bold uppercase tracking-widest text-primary">
              Enterprise Security
            </div>
            <div className="px-4 py-2 rounded-full glass border-white/10 text-[10px] font-bold uppercase tracking-widest text-primary">
              Scalable Core
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
