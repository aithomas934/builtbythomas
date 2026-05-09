import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Loader2, ChevronRight, Home as HomeIcon } from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { SEO } from '../components/SEO';
import ReactMarkdown from 'react-markdown';

export function CMSPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchPage();
  }, [slug]);

  const fetchPage = async () => {
    setLoading(true);
    setError(false);
    
    const { data, error } = await supabase
      .from('pages')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single();
    
    if (error || !data) {
      setError(true);
      setPage(null);
    } else {
      setPage(data);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-6 text-center">
        <div className="max-w-md">
          <h1 className="text-4xl font-display font-bold mb-4">Page not found</h1>
          <p className="text-white/60 mb-8">The page you are looking for might have been removed or is temporarily unavailable.</p>
          <Link to="/">
            <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 mx-auto shadow-lg shadow-primary/20">
              <HomeIcon className="w-5 h-5" />
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-32">
      <SEO 
        title={page.seo_title || page.title}
        description={page.seo_description || page.hero_subtitle}
        canonical={page.canonical_url}
        ogImage={page.og_image_url || page.featured_image_url}
        noIndex={page.no_index || page.status !== 'published'}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: page.title, url: `/${page.slug}` }
        ]}
      />

      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
          >
            <span className="w-8 h-px bg-primary/20" />
            {page.page_type || 'Standard Page'}
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold mb-8 leading-[1.1]"
          >
            {page.hero_title || page.title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 leading-relaxed max-w-2xl mb-12"
          >
            {page.hero_subtitle}
          </motion.p>

          {page.hero_cta_text && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link to={page.hero_cta_link || '/contact'}>
                <button className="px-10 py-5 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform group">
                  {page.hero_cta_text}
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Image */}
      {page.featured_image_url && (
        <section className="container mx-auto px-6 mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="aspect-[21/9] rounded-[3rem] overflow-hidden glass border-white/5"
          >
            <img 
              src={page.featured_image_url} 
              alt={page.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </section>
      )}

      {/* Main Content */}
      <section className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="prose prose-invert prose-primary max-w-none prose-headings:font-display prose-headings:font-bold prose-p:text-white/70 prose-p:leading-relaxed prose-li:text-white/70 prose-strong:text-white prose-a:text-primary hover:prose-a:opacity-80 transition-all font-sans"
          >
            <ReactMarkdown>{page.content}</ReactMarkdown>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
