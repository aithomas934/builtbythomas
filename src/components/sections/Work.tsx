import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';

const staticProjects = [
  {
    id: 'static-1',
    title: 'Automotive Inventory & Admin',
    project_type: 'Concept Project',
    short_description: 'Modern website for car dealers with inventory pages, technical specs gallery, and secure admin portal to manage stock and leads.',
    tags: ['Automotive', 'Inventory', 'Admin Portal'],
    color: 'from-blue-600/20 to-indigo-600/20',
  },
  {
    id: 'static-2',
    title: 'Garage Appointment System',
    project_type: 'Concept Project',
    short_description: 'Practical booking tool for garages where customers can request APK, maintenance, and repair appointments directly.',
    tags: ['Garage', 'Booking', 'Dashboard'],
    color: 'from-orange-600/20 to-red-600/20',
  },
  {
    id: 'static-3',
    title: 'Optician Appointment Portal',
    project_type: 'Healthcare / Business',
    short_description: 'Custom website with a secure eye-test booking flow, automated confirmations, and a client management dashboard.',
    tags: ['Optician', 'Booking', 'UX'],
    color: 'from-cyan-600/20 to-blue-600/20',
  },
  {
    id: 'static-4',
    title: 'Detailing Studio Website',
    project_type: 'Concept Project',
    short_description: 'Premium visual website for automotive specialists with before/after sliders, service packages, and quote request flows.',
    tags: ['Automotive', 'Detailing', 'Gallery'],
    color: 'from-purple-600/20 to-blue-600/20',
  }
];

interface ProjectCardProps {
  project: any;
  idx: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, idx }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
      className="group relative perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div 
        className="glass rounded-[2rem] overflow-hidden p-8 border-white/5 gradient-border relative z-10"
        style={{
          transform: "translateZ(75px)",
          transformStyle: "preserve-3d",
        }}
      >
        <div 
          className="aspect-[16/9] rounded-2xl bg-white/[0.03] mb-8 overflow-hidden relative border border-white/10 group-hover:border-white/20 transition-colors"
          style={{
            transform: "translateZ(50px)",
          }}
        >
          {/* Mockup Preview Area */}
          <div className="absolute inset-x-8 -bottom-10 h-full bg-white/5 rounded-t-xl group-hover:scale-105 group-hover:-translate-y-4 transition-transform duration-500" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <ArrowUpRight className="w-12 h-12 text-white/10 group-hover:text-primary transition-colors duration-500" />
          </div>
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
          <p className="text-white/60 text-sm max-w-sm">{project.short_description || project.desc}</p>
          <div className="flex gap-2 mt-2">
            {project.tags.map((tag: string) => (
              <span key={tag} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/50">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export function Work() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('status', 'published')
          .eq('featured', true)
          .order('sort_order', { ascending: true })
          .limit(4);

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
        <div className="flex flex-col md:row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Selected <span className="text-primary italic">work</span>
            </h2>
            <p className="text-white/60 text-lg">
              Showcasing logic-driven design and technical precision across different industries. 
              Each project is built for performance and impact.
            </p>
          </div>
          <Link to="/work" className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 text-primary hover:text-white transition-colors group">
            View all projects
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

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
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {projects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} idx={idx} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
