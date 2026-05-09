import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, 
  Car, Eye, Utensils, Scissors, UserCircle, 
  Wrench, Paintbrush, Building2 
} from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

const iconMap: { [key: string]: any } = {
  Car, Eye, Utensils, Scissors, UserCircle, Wrench, Paintbrush, Building2
};

export function IndustriesPage() {
  const { language, t } = useLanguage();
  const [industries, setIndustries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('industries')
        .select('*')
        .eq('status', 'published')
        .order('sort_order', { ascending: true });
      
      if (error) console.error(error);
      else setIndustries(data || []);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="pt-32 pb-32">
      <SEO 
        title="Websites per branche voor lokale bedrijven"
        description="Bekijk website- en webapp-oplossingen per branche, van opticiens en restaurants tot garages, detailingbedrijven, autodealers en salons."
      />
      <section className="container mx-auto px-6 mb-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-display font-bold mb-8 transition-all"
        >
          {t('industries.title')} <span className="text-primary italic">{t('industries.title.accent')}</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed"
        >
          {language === 'en' 
            ? 'I develop websites specifically designed for the needs of your sector. Choose your branch and discover what I can do for you.'
            : 'Ik ontwikkel websites die speciaal zijn ontworpen voor de behoeften van jouw sector. Kies jouw branche en ontdek wat ik voor je kan betekenen.'}
        </motion.p>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full py-20 text-center text-white/20 italic">
              {language === 'en' ? 'Loading industries...' : 'Branches laden...'}
            </div>
          ) : industries.map((industry, idx) => {
            const Icon = iconMap[industry.icon_name] || Building2;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <Link to={`/industries/${industry.slug}`}>
                  <div className="glass p-10 rounded-[3rem] border-white/5 h-full flex flex-col transition-all duration-500 hover:bg-white/[0.03] hover:border-primary/20">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4">
                      {language === 'nl' && industry.title_nl ? industry.title_nl : industry.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed mb-10 flex-grow">
                      {language === 'nl' && industry.short_description_nl ? industry.short_description_nl : industry.short_description}
                    </p>

                    <div className="space-y-3 mb-10">
                      {(language === 'nl' && industry.features_nl ? industry.features_nl : industry.features)?.slice(0, 3).map((f: string) => (
                        <div key={f} className="flex items-center gap-3 text-xs text-white/60">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary pt-6 border-t border-white/5">
                      {language === 'en' ? 'Discover possibilities' : 'Ontdek mogelijkheden'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Why industry-specific section */}
      <section className="container mx-auto px-6 py-32">
        <div className="glass rounded-[4rem] border-white/5 p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                {language === 'en' ? 'Why' : 'Waarom'} <span className="text-primary italic">{language === 'en' ? 'industry-specific' : 'sector-specifieke'}</span> {language === 'en' ? 'solutions?' : 'oplossingen?'}
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                {language === 'en'
                  ? "Every industry has its own challenges and customer expectations. An optician needs a reliable booking system, while a car dealer needs a high-performance inventory management tool. I don't build one-size-fits-all websites; I build tools that actually work for your business."
                  : "Elke sector heeft zijn eigen uitdagingen en klantverwachtingen. Een opticien heeft een betrouwbaar boekingssysteem nodig, terwijl een autodealer behoefte heeft aan een krachtig voorraadbeheersysteem. Ik bouw geen standaard websites; ik bouw tools die daadwerkelijk werken voor jouw bedrijf."}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold">{language === 'en' ? 'Better Conversion' : 'Betere Conversie'}</h4>
                  <p className="text-sm text-white/40">{language === 'en' ? 'Tailored to the way your customers make decisions.' : 'Afgestemd op de manier waarop jouw klanten beslissingen nemen.'}</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold">{language === 'en' ? 'Time Saving' : 'Tijdsbesparing'}</h4>
                  <p className="text-sm text-white/40">{language === 'en' ? 'Automate industry-specific tasks like bookings or inventory.' : 'Automatiseer sectorspecifieke taken zoals boekingen of voorraad.'}</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="aspect-square rounded-3xl glass border-white/5 flex flex-col items-center justify-center p-6 text-center">
                  <Utensils className="w-8 h-8 text-primary mb-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">{language === 'en' ? 'Hospitality' : 'Horeca'}</span>
                </div>
                <div className="aspect-square rounded-3xl glass border-white/10 bg-primary/10 flex flex-col items-center justify-center p-6 text-center">
                  <Car className="w-8 h-8 text-primary mb-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">{language === 'en' ? 'Automotive' : 'Automotive'}</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-square rounded-3xl glass border-white/10 bg-primary/5 flex flex-col items-center justify-center p-6 text-center">
                  <Eye className="w-8 h-8 text-primary mb-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">{language === 'en' ? 'Healthcare' : 'Zorg'}</span>
                </div>
                <div className="aspect-square rounded-3xl glass border-white/5 flex flex-col items-center justify-center p-6 text-center">
                  <Scissors className="w-8 h-8 text-primary mb-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">{language === 'en' ? 'Service' : 'Service'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry not found CTA */}
      <section className="container mx-auto px-6 pb-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-6">
            {language === 'en' ? 'Industry not listed?' : 'Jouw sector niet vermeld?'}
          </h2>
          <p className="text-white/60 text-lg mb-10">
            {language === 'en' 
              ? "Don't worry. I build custom solutions for all kinds of businesses. Let's discuss your specific needs in a short introductory call."
              : "Geen zorgen. Ik bouw maatwerkoplossingen voor allerlei soorten bedrijven. Laten we jouw specifieke behoeften bespreken in een kort kennismakingsgesprek."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <button className="px-10 py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                {language === 'en' ? 'Start a conversation' : 'Start een gesprek'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link to="/calculator">
              <button className="px-10 py-5 glass border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all">
                {language === 'en' ? 'Calculate your project' : 'Bereken jouw project'}
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
