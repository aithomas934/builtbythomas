import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function BlogPreview() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const fetchLatest = async () => {
      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(3);
      if (data) setPosts(data);
    };
    fetchLatest();
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">{t('blog_preview.badge')}</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              {t('blog_preview.title')} <span className="text-primary italic">{t('blog_preview.title.accent')}</span>
            </h3>
          </div>
          <Link to="/insights" className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-primary transition-all">
            {t('blog_preview.all')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <Link to={`/insights/${post.slug}`}>
                <div className="glass rounded-[2rem] border-white/5 overflow-hidden transition-all duration-500 hover:bg-white/[0.03]">
                  <div className="aspect-video relative overflow-hidden">
                    {post.cover_image_url ? (
                      <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full bg-white/5" />
                    )}
                    <div className="absolute top-4 right-4 px-3 py-1 glass rounded-full text-[8px] font-bold uppercase tracking-widest text-primary border-white/10">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">
                      <span>{new Date(post.published_at).toLocaleDateString()}</span>
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.reading_time}</span>
                      </div>
                    </div>
                    <h4 className="text-xl font-bold mb-4 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </h4>
                    <p className="text-white/40 text-xs italic line-clamp-2 mb-6">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-all">
                      {t('blog_preview.read')}
                      <ArrowRight className="w-3 h-3 translate-x-0 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
