import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';
import { 
  ArrowLeft, ArrowUpRight, CheckCircle2, 
  Code2, Tag, Calendar, User, 
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function ProjectDetailPage() {
  const { language, t } = useLanguage();
  const { slug } = useParams();
  const [project, setProject] = useState<any>(null);
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data: projectData, error: projectError } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single();
      
      if (projectError) {
        console.error(projectError);
      } else if (projectData) {
        setProject(projectData);
        
        const { data: imageData, error: imageError } = await supabase
          .from('project_images')
          .select('*')
          .eq('project_id', projectData.id)
          .order('sort_order', { ascending: true });
        
        if (!imageError) setImages(imageData || []);
      }
      setLoading(false);
    };
    fetchData();
  }, [slug]);

  if (loading) return <div className="pt-32 text-center text-white/20 italic">{language === 'en' ? 'Loading case study...' : 'Case study laden...'}</div>;
  if (!project) return <div className="pt-32 text-center text-white/20 italic">{language === 'en' ? 'Project not found.' : 'Project niet gevonden.'}</div>;

  const title = language === 'nl' && project.title_nl ? project.title_nl : project.title;
  const shortDescription = language === 'nl' && project.short_description_nl ? project.short_description_nl : project.short_description;
  const projectType = language === 'nl' && project.project_type_nl ? project.project_type_nl : project.project_type;
  const businessType = language === 'nl' && project.business_type_nl ? project.business_type_nl : project.business_type;
  const clientType = language === 'nl' && project.client_type_nl ? project.client_type_nl : project.client_type;
  const features = language === 'nl' && project.features_nl ? project.features_nl : project.features;
  const problem = language === 'nl' && project.problem_nl ? project.problem_nl : project.problem;
  const solution = language === 'nl' && project.solution_nl ? project.solution_nl : project.solution;
  const result = language === 'nl' && project.result_nl ? project.result_nl : project.result;

  const galleryImages = (project.gallery_images || []).length > 0 
    ? project.gallery_images.map((url: string, i: number) => ({ id: `new-${i}`, image_url: url, alt_text: title }))
    : images;

  return (
    <div className="pt-32 pb-32">
      <SEO 
        title={project.seo_title || `${title} | Case study`}
        description={project.seo_description || shortDescription}
        canonical={project.canonical_url}
        ogImage={project.og_image_url || project.featured_image_url}
        noIndex={project.no_index || project.status !== 'published'}
        ogType="article"
        breadcrumbs={[
          { name: language === 'en' ? 'Home' : 'Home', url: '/' },
          { name: language === 'en' ? 'Work' : 'Werk', url: '/work' },
          { name: title, url: `/work/${slug}` }
        ]}
      />
      <section className="container mx-auto px-6 mb-20">
        <Link to="/work" className="inline-flex items-center gap-2 text-white/40 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest mb-12 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
          {language === 'en' ? 'All Projects' : 'Alle Projecten'}
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-7/12">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-primary mb-6"
            >
              <span>{projectType}</span>
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <div className="flex items-center gap-2 text-white/40">
                <Tag className="w-3 h-3" />
                <span>{businessType}</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <div className="flex items-center gap-2 text-white/40">
                <Calendar className="w-3 h-3" />
                <span>{project.project_year || '2024'}</span>
              </div>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-display font-bold mb-8 leading-tight"
            >
              {title}
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              {(project.tags || []).map((tag: string) => (
                <span key={tag} className="px-4 py-1.5 glass border-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/60">
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/60 text-lg leading-relaxed mb-12"
            >
              {shortDescription}
            </motion.p>

            <div className="flex flex-wrap gap-4">
              {project.live_demo_url && (
                <a href={project.live_demo_url} target="_blank" rel="noopener noreferrer">
                  <button className="px-10 py-5 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform group">
                    {language === 'en' ? 'Visit website' : 'Bezoek website'}
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </a>
              )}
              <Link to="/contact">
                <button className="px-10 py-5 glass border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center gap-3">
                  {language === 'en' ? 'Similar project?' : 'Vergelijkbaar project?'}
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>

          <div className="lg:w-5/12 grid grid-cols-1 gap-6">
            <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                  <User className="w-3 h-3 text-primary" /> {language === 'en' ? 'Client Type' : 'Klant Type'}
                </h4>
                <p className="text-sm font-medium">{clientType || (language === 'en' ? 'SME / Local entrepreneur' : 'MKB / Lokale ondernemer')}</p>
              </div>
              <div className="pt-6 border-t border-white/5">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                  <Code2 className="w-3 h-3 text-primary" /> Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(project.tech_stack || ['React', 'Supabase', 'Tailwind']).map((tech: string) => (
                    <span key={tech} className="px-3 py-1 rounded bg-white/5 text-[10px] font-mono text-white/60">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="pt-6 border-t border-white/5">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-primary" /> {language === 'en' ? 'Key Features' : 'Kernpunten'}
                </h4>
                <div className="space-y-2">
                  {(features || (language === 'en' ? ['Performance optimization', 'Responsive design', 'CMS integration'] : ['Performance optimalisatie', 'Respsonsive design', 'CMS integratie'])).map((f: string) => (
                    <div key={f} className="flex items-center gap-2 text-xs text-white/40">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Feature Image */}
      <section className="container mx-auto px-6 mb-32">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="aspect-video rounded-[3rem] overflow-hidden glass border-white/5 shadow-2xl relative group"
        >
          <img src={project.featured_image_url} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
        </motion.div>
      </section>

      {/* Deep Dive Sections */}
      <section className="container mx-auto px-6 max-w-5xl mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-8">
                {language === 'en' ? 'The' : 'De'} <span className="text-white/40 italic">{language === 'en' ? 'Challenge' : 'Uitdaging'}</span>
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-white/60 leading-relaxed text-lg italic">
                  {problem || (language === 'en' 
                    ? "The client had an outdated website that didn't work well on mobile and generated no leads. There was a need for a modern platform that exudes trust and reflects the offline quality of the service online."
                    : "De client had een verouderde website die niet goed werkte op mobiel en geen leads genereerde. Er was behoefte aan een modern platform dat vertrouwen uitstraalt en de offline kwaliteit van de service online weerspiegelt.")}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-8">
                {language === 'en' ? 'The' : 'De'} <span className="text-primary italic">{language === 'en' ? 'Solution' : 'Oplossing'}</span>
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-white/60 leading-relaxed text-lg">
                  {solution || (language === 'en'
                    ? "I developed a custom webapp with a focus on speed and conversion. By using React and Supabase, the system is not only lightning fast, but also easy to manage via a custom admin dashboard."
                    : "Ik heb een op maat gemaakte webapp ontwikkeld met een focus op snelheid en conversie. Door gebruik te maken van React en Supabase is het systeem niet alleen razendsnel, maar ook eenvoudig te beheren via een maatwerk admin dashboard.")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-32 p-16 glass rounded-[3rem] border-white/5 text-center">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-6">{language === 'en' ? 'The Result' : 'Het Resultaat'}</h3>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-10 leading-tight">
            {result || (language === 'en' ? "A professional appearance and 400% increase in online inquiries." : "Een professionele uitstraling en 400% stijging in online aanvragen.")}
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-3xl font-display font-bold mb-1">99+</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">Google PageSpeed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display font-bold mb-1">100%</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">{language === 'en' ? 'Responsive' : 'Responsief'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display font-bold mb-1">&lt; 1s</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">{language === 'en' ? 'Load time' : 'Laadtijd'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {galleryImages.length > 0 && (
        <section className="container mx-auto px-6 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {galleryImages.map((img: any, i: number) => (
              <motion.div 
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-video rounded-3xl overflow-hidden glass border-white/5"
              >
                <img src={img.image_url} alt={img.alt_text} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Next Project CTA */}
      <section className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto py-20 border-t border-white/5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-6">{language === 'en' ? 'Next Project' : 'Volgende Project'}</p>
          <Link to="/work" className="text-4xl md:text-5xl font-display font-bold hover:text-primary transition-colors group">
            {language === 'en' ? 'View my other' : 'Bekijk mijn andere'} <span className="italic group-hover:pl-4 transition-all duration-500">{language === 'en' ? 'cases' : 'cases'}</span>
            <ArrowUpRight className="inline-block ml-4 w-10 h-10 align-middle mb-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
