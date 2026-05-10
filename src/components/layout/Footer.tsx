import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/lib/i18n';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [dynamicLinks, setDynamicLinks] = useState<any[]>([]);

  useEffect(() => {
    const fetchFooterNav = async () => {
      // 1. Fetch Explicit Navigation Items for footer
      const { data: navData } = await supabase
        .from('navigation_items')
        .select('*')
        .eq('location', 'footer')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      // 2. Fetch Pages that should show in footer
      const { data: pageData } = await supabase
        .from('pages')
        .select('title, slug')
        .eq('status', 'published')
        .eq('show_in_footer', true)
        .order('sort_order', { ascending: true });

      const pageLinks = pageData?.map(p => ({
        label: p.title,
        url: `/${p.slug}`,
        isExternal: false
      })) || [];

      if (navData && navData.length > 0) {
        const customLinks = navData.map(i => ({
          label: i.label,
          url: i.url,
          isExternal: i.open_in_new_tab
        }));
        setDynamicLinks(customLinks);
      } else {
        // Fallback: Just Privacy/Terms + dynamic pages
        setDynamicLinks([
          ...pageLinks,
          { label: t('footer.privacy'), url: '#', isExternal: false },
          { label: t('footer.terms'), url: '#', isExternal: false }
        ]);
      }
    };
    fetchFooterNav();
  }, [t]);

  return (
    <footer className="bg-black/50 border-t border-white/10 pt-20 pb-10 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-20">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter mb-6 block">
              builtbythomas<span className="text-primary">.nl</span>
            </Link>
            <p className="text-white/60 max-w-sm mb-8">
              {t('footer.description')}
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  whileHover={{ 
                    y: -5, 
                    scale: 1.1,
                    color: '#3b82f6',
                  }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 transition-all border border-white/5"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">{t('footer.services')}</h4>
            <ul className="space-y-4">
              {[
                { name: t('footer.service.business'), href: '/services' },
                { name: t('footer.service.interactive'), href: '/services' },
                { name: t('footer.service.booking'), href: '/services' },
                { name: t('footer.service.webapps'), href: '/services' },
                { name: t('footer.service.automotive'), href: '/services' },
                { name: t('footer.service.redesign'), href: '/services' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-white/60 hover:text-primary transition-colors text-sm">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">{t('footer.expertise')}</h4>
            <ul className="space-y-4">
              {[
                { name: t('footer.projects'), href: '/work' },
                { name: t('footer.industries'), href: '/industries' },
                { name: t('footer.insights'), href: '/insights' },
                { name: t('footer.calculator'), href: '/calculator' },
                { name: t('footer.pricing'), href: '/pricing' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-white/60 hover:text-primary transition-colors text-sm">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">{t('footer.company')}</h4>
            <ul className="space-y-4">
              {[
                { name: t('footer.services'), href: '/services' },
                { name: t('footer.process'), href: '/process' },
                { name: t('footer.about'), href: '/about' },
                { name: t('footer.contact'), href: '/contact' },
                { name: t('footer.login'), href: '/admin' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-white/60 hover:text-primary transition-colors text-sm">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-sm">
            © {currentYear} builtbythomas.nl. {t('footer.rights')}
          </p>
          <p className="text-white/40 text-sm italic">
            {t('footer.built_with')}
          </p>
          <div className="flex gap-8 text-sm text-white/40">
            {dynamicLinks.map((link, idx) => (
              <Link 
                key={idx} 
                to={link.url} 
                target={link.isExternal ? "_blank" : undefined}
                rel={link.isExternal ? "noopener noreferrer" : undefined}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
