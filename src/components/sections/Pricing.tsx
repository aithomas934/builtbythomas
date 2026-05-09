import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState, useMemo } from 'react';
import { supabase } from '@/src/lib/supabase';
import { useLanguage } from '@/src/lib/i18n';

export function Pricing() {
  const { t, language } = useLanguage();
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const localizedStaticPackages = useMemo(() => [
    {
      name: language === 'en' ? 'Starter Website' : 'Starter Website',
      price: language === 'en' ? 'From €750' : 'Vanaf €750',
      for: language === 'en' ? 'Small businesses that want to look professional online without complex functionality.' : 'Kleine bedrijven die er online professioneel uit willen zien zonder complexe functionaliteit.',
      includes: language === 'en' ? [
        'Modern one-page or small site',
        'Responsive design',
        'Contact form',
        'Basic SEO setup',
        'Fast loading structure',
        'Mobile-friendly layout',
        'Domain/hosting connection',
        'Basic launch support'
      ] : [
        'Moderne one-page of kleine site',
        'Responsive design',
        'Contactformulier',
        'Basis SEO-opzet',
        'Snelle laadstructuur',
        'Mobielvriendelijke lay-out',
        'Domein/hosting koppeling',
        'Basis opstarthulp'
      ],
      cta: language === 'en' ? 'Start with a website' : 'Start met een website'
    },
    {
      name: language === 'en' ? 'Business Website' : 'Zakelijke Website',
      price: language === 'en' ? 'From €1,500' : 'Vanaf €1.500',
      for: language === 'en' ? 'Businesses that need a complete website with multiple pages and stronger conversion flow.' : 'Bedrijven die een complete website nodig hebben met meerdere pagina\'s en sterkere conversieflow.',
      includes: language === 'en' ? [
        'Custom multi-page website',
        'Service pages',
        'Contact/intake forms',
        'Strong homepage structure',
        'SEO-friendly page setup',
        'Responsive design',
        'Clear calls-to-action',
        'Optional CMS structure',
        'Analytics-ready setup',
        'Launch support'
      ] : [
        'Maatwerk multi-page website',
        'Servicepagina\'s',
        'Contact/intakeformulieren',
        'Sterke homepage-structuur',
        'SEO-vriendelijke pagina-opzet',
        'Responsive design',
        'Duidelijke calls-to-action',
        'Optionele CMS-structuur',
        'Analytics-ready opzet',
        'Opstarthulp'
      ],
      cta: language === 'en' ? 'Build a business website' : 'Bouw een zakelijke website',
      popular: true
    },
    {
      name: language === 'en' ? 'Custom Webapp' : 'Maatwerk Webapp',
      price: language === 'en' ? 'Price on request' : 'Prijs op aanvraag',
      for: language === 'en' ? 'Businesses that need more than a website, such as booking systems or automotive inventory.' : 'Bedrijven die meer nodig hebben dan een website, zoals boekingssystemen of automotive inventaris.',
      includes: language === 'en' ? [
        'Custom functionality',
        'Dashboard or portal',
        'Secure login structure',
        'Forms and data handling',
        'Admin management tools',
        'Database structure',
        'Custom user flows',
        'Rigorous testing',
        'Scalable technical setup'
      ] : [
        'Maatwerk functionaliteit',
        'Dashboard of portaal',
        'Beveiligde inlogstructuur',
        'Formulieren en data-afhandeling',
        'Admin beheer-tools',
        'Databasestructuur',
        'Aangepaste gebruikersflows',
        'Grondig testen',
        'Schaalbare technische opzet'
      ],
      cta: language === 'en' ? 'Discuss a webapp' : 'Bespreek een webapp'
    },
    {
      name: language === 'en' ? 'Website Redesign' : 'Website Redesign',
      price: language === 'en' ? 'From €1,000' : 'Vanaf €1.000',
      for: language === 'en' ? 'Businesses with an outdated, slow or unclear website that needs a modern rebuild.' : 'Bedrijven met een verouderde, trage of onduidelijke website die een moderne herbouw nodig hebben.',
      includes: language === 'en' ? [
        'New visual direction',
        'Improved mobile layout',
        'Better structure',
        'Faster loading',
        'Clearer contact flow',
        'Modern animations',
        'Existing content improvement'
      ] : [
        'Nieuwe visuele richting',
        'Verbeterde mobiele lay-out',
        'Betere structuur',
        'Sneller laden',
        'Duidelijkere contactflow',
        'Moderne animaties',
        'Bestaande content verbetering'
      ],
      cta: language === 'en' ? 'Improve my website' : 'Verbeter mijn website'
    }
  ], [language]);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const { data, error } = await supabase
          .from('pricing_plans')
          .select('*')
          .eq('status', 'published')
          .order('sort_order', { ascending: true });

        if (error) {
          console.error('Pricing fetch error:', error);
          setPackages(localizedStaticPackages);
          return;
        }
        setPackages(data && data.length > 0 ? data : localizedStaticPackages);
      } catch (err) {
        console.error('Pricing fetch error:', err);
        setPackages(localizedStaticPackages);
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, [localizedStaticPackages]);

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">{t('pricing.title')}</h2>
          <p className="text-white/60 text-lg">
            {t('pricing.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass p-8 rounded-[2.5rem] border-white/5 relative flex flex-col h-full ${
                (pkg.is_popular || pkg.popular) ? 'border-primary/30 ring-1 ring-primary/20 bg-primary/[0.03]' : ''
              }`}
            >
              {(pkg.is_popular || pkg.popular) && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                  <Star className="w-3 h-3" /> {t('pricing.popular')}
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                <div className="text-3xl font-display font-bold text-primary mb-4 flex items-baseline gap-1">
                  {pkg.price_prefix && <span className="text-xs font-normal text-white/40">{pkg.price_prefix}</span>}
                  <span>{pkg.price}</span>
                  {pkg.price_suffix && <span className="text-xs font-normal text-white/40">{pkg.price_suffix}</span>}
                </div>
                <p className="text-xs text-white/60 leading-relaxed min-h-[40px] italic">
                  {pkg.description || pkg.for}
                </p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {(pkg.features || pkg.includes).map((item: string) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-xs text-white/60">{item}</span>
                  </div>
                ))}
              </div>

              <Link to={pkg.cta_url || "/contact"} className="w-full">
                <button className={`w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 group ${
                  (pkg.is_popular || pkg.popular) ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'glass border-white/10 hover:border-white/30 text-white'
                }`}>
                  {pkg.cta_label || pkg.cta}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 glass rounded-[2rem] border-white/5 bg-white/[0.01] text-center max-w-4xl mx-auto">
          <p className="text-sm text-white/40 leading-relaxed">
            {t('pricing.disclaimer')}
          </p>
        </div>
      </div>
    </section>
  );
}
