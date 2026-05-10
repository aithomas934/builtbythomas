import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FolderKanban, ListFilter, Calendar, Type, SortAsc, SortDesc } from 'lucide-react';
import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/src/lib/i18n';

const staticProjects = [
  {
    id: 'static-1',
    title: 'Automotive Inventory & Admin',
    project_type: 'Concept Project',
    short_description: 'Modern website for car dealers with inventory pages, technical specs gallery, and secure admin portal to manage stock and leads.',
    short_description_nl: 'Moderne website voor autodealers met voorraadpagina\'s, technische specs galerij en beveiligd admin portaal voor beheer van voorraad en leads.',
    tags: ['Automotive', 'Inventory', 'Admin Portal'],
    color: 'from-blue-600/20 to-indigo-600/20',
  },
  {
    id: 'static-2',
    title: 'Garage Appointment System',
    project_type: 'Concept Project',
    short_description: 'Practical booking tool for garages where customers can request APK, maintenance, and repair appointments directly.',
    short_description_nl: 'Praktische boekingstool voor garages waar klanten direct APK, onderhoud en reparatie-afspraken kunnen aanvragen.',
    tags: ['Garage', 'Booking', 'Dashboard'],
    color: 'from-orange-600/20 to-red-600/20',
  },
  {
    id: 'static-3',
    title: 'Optician Appointment Portal',
    project_type: 'Healthcare / Business',
    short_description: 'Custom website with a secure eye-test booking flow, automated confirmations, and a client management dashboard.',
    short_description_nl: 'Maatwerk website met een beveiligde oogmeet-boekingsflow, automatische bevestigingen en een klantenbeheer dashboard.',
    tags: ['Optician', 'Booking', 'UX'],
    color: 'from-cyan-600/20 to-blue-600/20',
  },
  {
    id: 'static-4',
    title: 'Detailing Studio Website',
    project_type: 'Concept Project',
    short_description: 'Premium visual website for automotive specialists with before/after sliders, service packages, and quote request flows.',
    short_description_nl: 'Premium visuele website voor automotive specialisten met voor/na sliders, servicepakketten en offerteflows.',
    tags: ['Automotive', 'Detailing', 'Gallery'],
    color: 'from-purple-600/20 to-blue-600/20',
  }
];

interface ProjectCardProps {
  project: any;
  idx: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, idx }) => {
  const { language } = useLanguage();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="group relative perspective-1000 block"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
    >
      <Link to={`/work/${project.slug || '#'}`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color || 'from-primary/20 to-blue-600/20'} rounded-[2rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
        
        <div 
          className="glass rounded-[2rem] overflow-hidden p-8 border-white/5 gradient-border relative z-10 transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] group-hover:bg-white/[0.03]"
          style={{
            transform: "translateZ(75px)",
            transformStyle: "preserve-3d",
          }}
        >
          <div 
            className="aspect-[16/9] rounded-2xl bg-white/[0.03] mb-8 overflow-hidden relative border border-white/10 group-hover:border-white/20 transition-colors shadow-inner"
            style={{
              transform: "translateZ(50px)",
            }}
          >
            {/* Project Preview */}
            {project.featured_image_url ? (
              <img 
                src={project.featured_image_url} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <>
                <div className="absolute inset-x-8 -bottom-10 h-full bg-white/5 rounded-t-xl group-hover:scale-105 group-hover:-translate-y-4 transition-transform duration-500" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <ArrowUpRight className="w-12 h-12 text-white/10 group-hover:text-primary transition-colors duration-500" />
                </div>
              </>
            )}
  
            {project.live_demo_url && (
              <div className="absolute top-4 right-4 p-2 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          
          <div 
            className="flex flex-col gap-4"
            style={{
              transform: "translateZ(25px)",
            }}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">{project.project_type || project.type}</span>
                <h3 className="text-2xl font-display font-bold mt-1 text-white">{project.title}</h3>
              </div>
            </div>
            <p className="text-white/60 text-sm max-w-sm line-clamp-2">
              {language === 'nl' && project.short_description_nl ? project.short_description_nl : (project.short_description || project.desc)}
            </p>
            <div className="flex gap-2 mt-2">
              {project.tags?.map((tag: string) => (
                <span key={tag} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/50">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

interface WorkProps {
  featuredOnly?: boolean;
  showLink?: boolean;
  hideHeader?: boolean;
}

export function Work({ featuredOnly = true, showLink = true, hideHeader = false }: WorkProps) {
  const { t } = useLanguage();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'title' | 'date' | 'type'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else if (sortBy === 'date') {
        const dateA = new Date(a.created_at || 0).getTime();
        const dateB = new Date(b.created_at || 0).getTime();
        comparison = dateA - dateB;
      } else if (sortBy === 'type') {
        const typeA = a.project_type || a.type || '';
        const typeB = b.project_type || b.type || '';
        comparison = typeA.localeCompare(typeB);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [projects, sortBy, sortOrder]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        let query = supabase
          .from('projects')
          .select('*')
          .eq('status', 'published');

        if (featuredOnly) {
          query = query.eq('featured', true);
        }

        const { data, error } = await query
          .order('sort_order', { ascending: true })
          .limit(featuredOnly ? 4 : 50);

        if (error) {
          console.error('Work projects fetch error:', error);
          setProjects(staticProjects);
          return;
        }
        setProjects(data && data.length > 0 ? data : staticProjects);
      } catch (err) {
        console.error('Work projects fetch error:', err);
        setProjects(staticProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="work" className="py-32">
      <div className="container mx-auto px-6">
        {!hideHeader && (
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                {t('work.title')} <span className="text-primary italic">{t('work.title.accent')}</span>
              </h2>
              <p className="text-white/60 text-lg">
                {t('work.subtitle')}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full md:w-auto">
              {/* Sort Controls */}
              <div className="flex items-center gap-2 p-1.5 glass rounded-2xl border-white/5">
                {[
                  { id: 'date', label: t('nav.calculator') === 'Calculator' ? 'Date' : 'Datum', icon: Calendar },
                  { id: 'title', label: t('nav.calculator') === 'Calculator' ? 'Title' : 'Titel', icon: Type },
                  { id: 'type', label: t('nav.calculator') === 'Calculator' ? 'Type' : 'Type', icon: ListFilter }
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      if (sortBy === option.id) {
                        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                      } else {
                        setSortBy(option.id as any);
                        setSortOrder(option.id === 'date' ? 'desc' : 'asc');
                      }
                    }}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all",
                      sortBy === option.id 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : "text-white/40 hover:text-white/60 hover:bg-white/5"
                    )}
                  >
                    <option.icon className="w-3.5 h-3.5" />
                    {option.label}
                    {sortBy === option.id && (
                      sortOrder === 'asc' ? <SortAsc className="w-3 h-3 ml-1" /> : <SortDesc className="w-3 h-3 ml-1" />
                    )}
                  </button>
                ))}
              </div>

              {showLink && (
                <Link to="/work" className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 text-primary hover:text-white transition-colors group ml-auto">
                  {t('work.view_all')}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              )}
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center py-32"
            >
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </motion.div>
          ) : (
            <motion.div
              key={`${sortBy}-${sortOrder}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {sortedProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} idx={idx} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
