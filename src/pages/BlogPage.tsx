import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Search } from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function BlogPage() {
  const { language, t } = useLanguage();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false });
    
    if (error) console.error(error);
    else setPosts(data || []);
    setLoading(false);
  };

  const filteredPosts = posts.filter(post => {
    const title = language === 'nl' && post.title_nl ? post.title_nl : post.title;
    const category = language === 'nl' && post.category_nl ? post.category_nl : post.category;
    return title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           category.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="pt-32">
      <SEO 
        title="Insights over websites, webapps en online groei"
        description="Lees praktische inzichten over moderne websites, webapps, online vindbaarheid, conversie, snelheid, CMS-systemen en digitale groei voor lokale bedrijven."
      />
      <section className="container mx-auto px-6 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold mb-8 italic"
          >
            {language === 'en' ? 'Insights &' : 'Insights &'} <span className="text-primary italic">{language === 'en' ? 'Expertise' : 'Expertise'}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg md:text-xl leading-relaxed mb-12"
          >
            {language === 'en' 
              ? 'Articles about technology, design, and growth for local entrepreneurs. I share my knowledge to take your business to the next level online.'
              : 'Artikelen over techniek, design en groei voor lokale ondernemers. Ik deel mijn kennis om jouw bedrijf online naar een hoger niveau te tillen.'}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-2xl mx-auto"
          >
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
            <input 
              type="text"
              placeholder={language === 'en' ? 'Search in insights...' : 'Zoek in insights...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-5 rounded-2xl glass border-white/10 focus:border-primary/50 outline-none text-base transition-all"
            />
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-32">
        {loading ? (
          <div className="py-20 text-center text-white/20 italic">
            {language === 'en' ? 'Loading articles...' : 'Artikelen laden...'}
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => {
              const title = language === 'nl' && post.title_nl ? post.title_nl : post.title;
              const category = language === 'nl' && post.category_nl ? post.category_nl : post.category;
              const excerpt = language === 'nl' && post.excerpt_nl ? post.excerpt_nl : post.excerpt;
              
              return (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group cursor-pointer"
                >
                  <Link to={`/insights/${post.slug}`}>
                    <div className="glass rounded-[2.5rem] border-white/5 overflow-hidden transition-all duration-500 hover:bg-white/[0.03] flex flex-col h-full">
                      <div className="aspect-[16/10] overflow-hidden relative">
                        {post.cover_image_url ? (
                          <img 
                            src={post.cover_image_url} 
                            alt={title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full bg-white/5 flex items-center justify-center"></div>
                        )}
                        <div className="absolute top-6 right-6 px-4 py-1.5 glass rounded-full text-[10px] font-bold uppercase tracking-widest text-primary border-white/10">
                          {category}
                        </div>
                      </div>
                      
                      <div className="p-10 flex-grow">
                        <div className="flex items-center gap-4 text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4">
                          <span>{new Date(post.published_at).toLocaleDateString(language === 'en' ? 'en-US' : 'nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3 h-3" />
                            <span>{post.reading_time}</span>
                          </div>
                        </div>
                        
                        <h2 className="text-2xl font-bold mb-4 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                          {title}
                        </h2>
                        
                        <p className="text-white/40 text-sm leading-relaxed line-clamp-3 mb-8 italic">
                          {excerpt}
                        </p>

                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mt-auto">
                          {language === 'en' ? 'Read more' : 'Lees verder'}
                          <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-2 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center text-white/20 italic">
            {language === 'en' ? 'No articles found.' : 'Geen artikelen gevonden.'}
          </div>
        )}
      </section>
    </div>
  );
}
