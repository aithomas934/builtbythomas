import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';
import { Clock, ArrowLeft, ArrowUpRight, Share2, Calendar } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useLanguage } from '@/src/lib/i18n';

export function BlogDetailPage() {
  const { language, t } = useLanguage();
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single();
      
      if (error) console.error(error);
      else setPost(data);
      setLoading(false);
    };

    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 flex justify-center py-20 text-white/20 italic">
        {language === 'en' ? 'Loading article...' : 'Artikel laden...'}
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-32 text-center py-20 space-y-6">
        <h1 className="text-3xl font-display font-bold">
          {language === 'en' ? 'Article not found' : 'Artikel niet gevonden'}
        </h1>
        <Link to="/insights" className="inline-flex items-center gap-2 text-primary font-bold">
          <ArrowLeft className="w-4 h-4" />
          {language === 'en' ? 'Back to overview' : 'Terug naar overzicht'}
        </Link>
      </div>
    );
  }

  const title = language === 'nl' && post.title_nl ? post.title_nl : post.title;
  const category = language === 'nl' && post.category_nl ? post.category_nl : post.category;
  const excerpt = language === 'nl' && post.excerpt_nl ? post.excerpt_nl : post.excerpt;
  const content = language === 'nl' && post.content_nl ? post.content_nl : post.content;

  return (
    <div className="pt-32 pb-32">
      <SEO 
        title={post.seo_title || title}
        description={post.seo_description || excerpt}
        canonical={post.canonical_url}
        ogImage={post.og_image_url || post.cover_image_url}
        noIndex={post.no_index || post.status !== 'published'}
        ogType="article"
        breadcrumbs={[
          { name: language === 'en' ? 'Home' : 'Home', url: '/' },
          { name: language === 'en' ? 'Insights' : 'Insights', url: '/insights' },
          { name: title, url: `/insights/${slug}` }
        ]}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description: post.seo_description || excerpt,
          image: [post.og_image_url || post.cover_image_url],
          datePublished: post.published_at,
          author: [{
            '@type': 'Person',
            name: post.author || 'Lumina Digital'
          }]
        }}
      />
      <article className="container mx-auto px-6 max-w-4xl">
        <Link to="/insights" className="inline-flex items-center gap-2 text-white/40 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest mb-12 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
          {language === 'en' ? 'All Insights' : 'Alle Insights'}
        </Link>

        <header className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-primary mb-6"
          >
            <span>{category}</span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-2 text-white/40">
              <Calendar className="w-3 h-3" />
              <span>{new Date(post.published_at).toLocaleDateString(language === 'en' ? 'en-US' : 'nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="text-white/40">By {post.author || 'Lumina Digital'}</div>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-2 text-white/40">
              <Clock className="w-3 h-3" />
              <span>{post.reading_time}</span>
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight"
          >
            {title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg italic leading-relaxed"
          >
            {excerpt}
          </motion.p>
        </header>

        {post.cover_image_url && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="aspect-video rounded-[3rem] overflow-hidden glass border-white/5 mb-16 shadow-2xl shadow-black/40"
          >
            <img src={post.cover_image_url} alt="" className="w-full h-full object-cover" />
          </motion.div>
        )}

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="prose prose-invert prose-primary max-w-none mb-20"
        >
          <div className="markdown-body">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        </motion.div>

        {/* Dynamic CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-12 glass rounded-[3rem] border-white/10 relative overflow-hidden group shadow-2xl shadow-primary/5"
        >
          <div className="absolute top-0 right-0 p-8">
            <Share2 className="w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors" />
          </div>
          
          <div className="max-w-xl relative z-10">
            <h3 className="text-2xl font-display font-bold mb-4 leading-tight">
              {language === 'en' ? 'Want to know what this can mean for your business?' : 'Wil je weten wat dit voor jouw bedrijf kan betekenen?'}
            </h3>
            <p className="text-white/60 text-sm mb-8 leading-relaxed">
              {language === 'en'
                ? 'Schedule a free meeting or request a website scan to see where your growth opportunities lie.'
                : 'Plan een gratis kennismaking of vraag een vrijblijvende website-scan aan om te zien waar jouw groeikansen liggen.'}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/calculator">
                <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform group/btn">
                  {language === 'en' ? 'Start Calculator' : 'Start Calculator'}
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </Link>
              <Link to="/contact">
                <button className="px-8 py-4 glass border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all">
                  {language === 'en' ? 'Contact me' : 'Contact opnemen'}
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
