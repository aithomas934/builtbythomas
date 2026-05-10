import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';
import { 
  ArrowLeft, ArrowUpRight, CheckCircle2, 
  Car, Eye, Utensils, Scissors, UserCircle, 
  Wrench, Paintbrush, Building2,
  Sparkles, ShieldCheck, Zap,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

const iconMap: { [key: string]: any } = {
  Car, Eye, Utensils, Scissors, UserCircle, Wrench, Paintbrush, Building2
};

export function IndustryDetailPage() {
  const { language, t } = useLanguage();
  const { slug } = useParams();
  const [industry, setIndustry] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('industries')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single();
      
      if (error) {
        console.error(error);
      } else {
        setIndustry(data);
        
        // Fetch related projects
        const { data: projectData, error: projectError } = await supabase
          .from('projects')
          .select('*')
          .eq('status', 'published')
          .ilike('business_type', `%${data.title}%`)
          .limit(3);
        
        if (projectError) console.error(projectError);
        else setProjects(projectData || []);
      }
      setLoading(false);
    };
    fetchData();
  }, [slug]);

  if (loading) return <div className="pt-32 text-center text-white/20 italic">{language === 'en' ? 'Loading industry insights...' : 'Branche-insights laden...'}</div>;
  if (!industry) return <div className="pt-32 text-center text-white/20 italic">{language === 'en' ? 'Industry not found.' : 'Branche niet gevonden.'}</div>;

  const Icon = iconMap[industry.icon_name] || Building2;

  const title = language === 'nl' && industry.title_nl ? industry.title_nl : industry.title;
  const description = language === 'nl' && industry.full_description_nl ? industry.full_description_nl : industry.full_description;
  const painPoints = language === 'nl' && industry.pain_points_nl ? industry.pain_points_nl : industry.pain_points;
  const recommendedFeatures = language === 'nl' && industry.recommended_features_nl ? industry.recommended_features_nl : industry.recommended_features;

  return (
    <div className="pt-32 pb-32">
      <SEO 
        title={industry.seo_title || `Website laten maken voor ${title}`}
        description={industry.seo_description || `Moderne website of webapp laten maken voor ${title}. builtbythomas.nl bouwt snelle, duidelijke en conversiegerichte oplossingen voor lokale bedrijven.`}
        canonical={industry.canonical_url}
        ogImage={industry.og_image_url || industry.image_url}
        noIndex={industry.no_index || industry.status !== 'published'}
        ogType="article"
        breadcrumbs={[
          { name: language === 'en' ? 'Home' : 'Home', url: '/' },
          { name: language === 'en' ? 'Industries' : 'Branches', url: '/industries' },
          { name: title, url: `/industries/${slug}` }
        ]}
      />
      <section className="container mx-auto px-6 mb-20">
        <Link to="/industries" className="inline-flex items-center gap-2 text-white/40 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest mb-12 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
          {language === 'en' ? 'All industries' : 'Alle branches'}
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-16 h-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center mb-8"
            >
              <Icon className="w-8 h-8 text-primary" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight"
            >
              {language === 'en' ? 'Custom work for' : 'Maatwerk voor'} <br />
              <span className="text-primary italic">{title}</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg leading-relaxed mb-10"
            >
              {description}
            </motion.p>
            <div className="flex flex-wrap gap-4">
              <Link to="/calculator">
                <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform group">
                  {language === 'en' ? 'Calculate your project' : 'Bereken jouw project'}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="lg:w-1/2 glass rounded-[3rem] border-white/5 overflow-hidden aspect-video relative group"
          >
            {industry.image_url ? (
              <img src={industry.image_url} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            ) : (
              <div className="w-full h-full bg-white/5 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-white/10" />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Pain Points & Solution */}
      <section className="container mx-auto px-6 py-32 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="space-y-10">
            <h2 className="text-3xl font-display font-bold mb-10">
              {language === 'en' ? 'Avoid these' : 'Voorkom deze'} <span className="text-red-400 italic">{language === 'en' ? 'pitfalls' : 'valkuilen'}</span>
            </h2>
            <div className="space-y-6">
              {(painPoints || []).map((point: string, i: number) => (
                <div key={i} className="flex items-start gap-4 p-6 glass border-white/5 rounded-2xl bg-red-400/[0.02]">
                  <div className="w-6 h-6 rounded-full bg-red-400/10 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-red-400 text-xs font-bold">!</span>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h2 className="text-3xl font-display font-bold mb-10">
              {language === 'en' ? 'Smart' : 'Slimme'} <span className="text-green-400 italic">{language === 'en' ? 'solutions' : 'oplossingen'}</span>
            </h2>
            <div className="space-y-6">
              {(recommendedFeatures || []).map((feature: string, i: number) => (
                <div key={i} className="flex items-start gap-4 p-6 glass border-white/5 rounded-2xl bg-green-400/[0.02]">
                  <div className="w-6 h-6 rounded-full bg-green-400/10 flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed font-bold">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="container mx-auto px-6 py-32 bg-white/[0.01] rounded-[4rem]">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-display font-bold mb-6">
            {language === 'en' ? 'Why choose this approach?' : 'Waarom kiezen voor deze aanpak?'}
          </h2>
          <p className="text-white/40 leading-relaxed">
            {language === 'en' 
              ? 'Not a standard template, but a platform that grows with your business.' 
              : 'Geen standaard template, maar een platform dat meegroeit met jouw onderneming.'}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-10 glass border-white/5 rounded-3xl text-center hover:bg-white/[0.03] transition-colors">
            <Zap className="w-10 h-10 text-primary mx-auto mb-6" />
            <h3 className="font-bold mb-4">{language === 'en' ? 'Faster Conversion' : 'Snellere Conversie'}</h3>
            <p className="text-xs text-white/40 leading-relaxed">
              {language === 'en' 
                ? 'Optimized for leads and simple contact points.' 
                : 'Geoptimaliseerd voor leads en eenvoudige contactmomenten.'}
            </p>
          </div>
          <div className="p-10 glass border-white/5 rounded-3xl text-center hover:bg-white/[0.03] transition-colors">
            <ShieldCheck className="w-10 h-10 text-primary mx-auto mb-6" />
            <h3 className="font-bold mb-4">{language === 'en' ? 'Reliable Appearance' : 'Betrouwbare Uitstraling'}</h3>
            <p className="text-xs text-white/40 leading-relaxed">
              {language === 'en' 
                ? 'Professional presentation that builds trust with your customers.' 
                : 'Professionele presentatie die vertrouwen wekt bij jouw klanten.'}
            </p>
          </div>
          <div className="p-10 glass border-white/5 rounded-3xl text-center hover:bg-white/[0.03] transition-colors">
            <Sparkles className="w-10 h-10 text-primary mx-auto mb-6" />
            <h3 className="font-bold mb-4">{language === 'en' ? 'Focus on Your Brand' : 'Focus op Jouw Merk'}</h3>
            <p className="text-xs text-white/40 leading-relaxed">
              {language === 'en' 
                ? 'Custom design that fits perfectly with your corporate identity.' 
                : 'Maatwerk design dat perfect aansluit bij jouw bedrijfsidentiteit.'}
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      {industry.example_use_cases && industry.example_use_cases.length > 0 && (
        <section className="container mx-auto px-6 py-32 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-12 text-center">
              {language === 'en' ? 'Practical' : 'Praktische'} <span className="text-primary italic">{language === 'en' ? 'use cases' : 'toepassingen'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {industry.example_use_cases.map((useCase: string, i: number) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 glass border-white/5 rounded-3xl hover:bg-white/[0.03] transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <Zap className="w-4 h-4" />
                    </div>
                    <p className="text-sm font-medium text-white/80">{useCase}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects for this Industry */}
      {projects.length > 0 && (
        <section className="container mx-auto px-6 py-32 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-4">
                {language === 'en' ? 'Proof of impact' : 'Bewijs van impact'}
              </p>
              <h2 className="text-4xl font-display font-bold">
                {language === 'en' ? 'Featured' : 'Uitgelichte'} <span className="text-white/40 italic">{title}</span> {language === 'en' ? 'projects' : 'projecten'}
              </h2>
            </div>
            <Link to="/work" className="text-xs font-bold uppercase tracking-widest text-primary hover:tracking-[0.2em] transition-all flex items-center gap-2 group">
              {language === 'en' ? 'View all projects' : 'Alle projecten bekijken'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((proj) => {
              const projTitle = language === 'nl' && proj.title_nl ? proj.title_nl : proj.title;
              const projLabel = language === 'nl' && proj.label_nl ? proj.label_nl : proj.label;
              
              return (
                <Link key={proj.id} to={`/work/${proj.slug}`} className="group">
                  <div className="glass rounded-[2.5rem] border-white/5 overflow-hidden transition-all duration-500 hover:bg-white/[0.03]">
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img 
                        src={proj.featured_image_url} 
                        alt={projTitle} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute top-6 left-6 px-4 py-1.5 glass rounded-full text-[10px] font-bold uppercase tracking-widest border-white/10 text-white">
                        {projLabel}
                      </div>
                    </div>
                    <div className="p-10">
                      <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{projTitle}</h3>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                        {language === 'en' ? 'View case study' : 'Bekijk case study'}
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="container mx-auto px-6 pt-32 text-center">
        <div className="max-w-2xl mx-auto p-16 glass rounded-[3rem] border-white/10 shadow-2xl">
          <h2 className="text-3xl font-display font-bold mb-6">
            {language === 'nl' && industry.cta_text_nl ? industry.cta_text_nl : (industry.cta_text || (language === 'en' ? 'Ready to transform your online presence?' : 'Klaar om jouw online presence te transformeren?'))}
          </h2>
          <p className="text-white/60 mb-10 leading-relaxed italic">
            {language === 'en' 
              ? 'Request a free website scan or schedule a 15-minute introduction.' 
              : 'Vraag een gratis website-scan aan of plan een kennismaking van 15 minuten.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={industry.cta_link || "/contact"}>
              <button className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                {language === 'nl' && industry.cta_text_nl ? industry.cta_text_nl : (industry.cta_text || (language === 'en' ? 'Start a project' : 'Start een project'))}
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </Link>
            {!industry.cta_link && (
              <Link to="/calculator">
                <button className="w-full sm:w-auto px-10 py-5 glass border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all">
                  {language === 'en' ? 'Project calculator' : 'Project calculator'}
                </button>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
