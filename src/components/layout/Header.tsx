import { motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/src/lib/i18n';
import { supabase } from '@/src/lib/supabase';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const [navLinks, setNavLinks] = useState<any[]>([]);

  useEffect(() => {
    const fetchNav = async () => {
      // 1. Fetch Explicit Navigation Items
      const { data: navData } = await supabase
        .from('navigation_items')
        .select('*')
        .eq('location', 'header')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      // 2. Fetch Pages that should show in nav
      const { data: pageData } = await supabase
        .from('pages')
        .select('title, slug')
        .eq('status', 'published')
        .eq('show_in_navigation', true)
        .order('sort_order', { ascending: true });

      const dynamicPageLinks = pageData?.map(p => ({
        name: p.title,
        href: `/${p.slug}`,
        external: false
      })) || [];

      if (navData && navData.length > 0) {
        // If we have custom nav items, use them (and maybe append pages if not already linked?)
        const customLinks = navData.map(i => ({
          name: i.label,
          href: i.url,
          external: i.open_in_new_tab
        }));
        setNavLinks(customLinks);
      } else {
        // Fallback to hardcoded + dynamic pages
        const fallbackLinks = [
          { name: t('nav.work'), href: '/work' },
          { name: t('nav.services'), href: '/services' },
          { name: t('nav.industries'), href: '/industries' },
          { name: t('nav.process'), href: '/process' },
          { name: t('nav.about'), href: '/about' },
          { name: t('nav.pricing'), href: '/pricing' },
          { name: t('nav.insights'), href: '/insights' },
          { name: t('nav.calculator'), href: '/calculator' },
          ...dynamicPageLinks
        ];
        setNavLinks(fallbackLinks);
      }
    };
    fetchNav();
  }, [t]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "py-4" : "py-6"
      )}
    >
      <div className="container mx-auto px-6">
        <div className={cn(
          "flex items-center justify-between rounded-full px-6 py-3 transition-colors duration-300",
          isScrolled ? "glass" : "bg-transparent"
        )}>
          <Link to="/" className="text-xl font-display font-bold tracking-tighter flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm group-hover:rotate-12 transition-transform">b</span>
            <span>builtbythomas<span className="text-primary">.nl</span></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={cn(
                  "text-[11px] xl:text-xs font-medium transition-colors whitespace-nowrap",
                  location.pathname === link.href ? "text-primary" : "text-white/70 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center gap-4 ml-2 xl:ml-4 pl-4 border-l border-white/10">
              <button 
                onClick={() => setLanguage(language === 'en' ? 'nl' : 'en')}
                className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-primary transition-colors flex items-center gap-2"
              >
                <Globe className="w-3 h-3" />
                {language === 'en' ? 'NL' : 'EN'}
              </button>

              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 xl:px-6 py-2 bg-primary rounded-full text-[11px] xl:text-xs font-semibold flex items-center gap-2 group whitespace-nowrap"
                >
                  {t('nav.contact')}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'nl' : 'en')}
              className="px-3 py-1 glass rounded-full text-[10px] font-bold uppercase tracking-widest text-primary border-white/5"
            >
              {language === 'en' ? 'NL' : 'EN'}
            </button>
            <button
              className="text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 right-0 glass mt-4 mx-6 rounded-3xl p-6 lg:hidden overflow-hidden"
        >
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium",
                  location.pathname === link.href ? "text-primary" : "text-white/70 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              <button className="mt-4 px-6 py-4 bg-primary rounded-2xl text-lg font-semibold w-full">
                {t('nav.contact')}
              </button>
            </Link>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
