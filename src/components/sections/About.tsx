import { motion } from 'framer-motion';
import { useLanguage } from '@/src/lib/i18n';

export function About() {
  const { language } = useLanguage();

  return (
    <section id="about" className="py-32">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] bg-gradient-to-tr from-primary to-secondary p-1">
              <div className="w-full h-full rounded-[2.9rem] bg-dark overflow-hidden flex items-center justify-center">
                {/* Visual Placeholder for Thomas */}
                <div className="text-center">
                  <span className="text-9xl font-display font-bold text-white/5">T.</span>
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-dark to-transparent" />
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-10 -right-10 p-8 glass rounded-3xl border-white/10 hidden md:block">
              <p className="text-2xl font-bold text-primary">30+</p>
              <p className="text-xs text-white/40 uppercase tracking-widest">{language === 'en' ? 'Industry projects' : 'Industrie projecten'}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-10">
              {language === 'en' ? 'Why' : 'Waarom'} <span className="text-primary italic">Built by Thomas</span>
            </h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>
                {language === 'en' 
                  ? 'I started builtbythomas.nl because many small businesses and local brands deserve better websites than generic, bloated templates can offer.'
                  : 'Ik ben builtbythomas.nl begonnen omdat veel kleine bedrijven en lokale merken betere websites verdienen dan wat generieke templates kunnen bieden.'}
              </p>
              <p>
                {language === 'en'
                  ? 'A high-quality digital product should be an asset, not a frustration. I combine my background in UI/UX design with logic-heavy development to build tools that actually help your business run smoother.'
                  : 'Een hoogwaardig digitaal product moet een verrijking zijn, geen frustratie. Ik combineer mijn achtergrond in UI/UX design met logica-gedreven ontwikkeling om tools te bouwen die jouw bedrijf echt helpen soepeler te draaien.'}
              </p>
              <p>
                {language === 'en'
                  ? "Whether you're a local store owner or an entrepreneur with a new vision, you get a personal partner who understands the technical details so you don't have to."
                  : "Of je nu een lokale winkeleigenaar bent of een ondernemer met een nieuwe visie, je krijgt een persoonlijke partner die de technische details begrijpt, zodat jij dat niet hoeft."}
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-6">
              {(language === 'en' ? [
                'Practical design',
                'Custom functionality',
                'High performance',
                'Business-centric',
              ] : [
                'Praktisch design',
                'Maatwerk functionaliteit',
                'Hoge performance',
                'Business-centric',
              ]).map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
