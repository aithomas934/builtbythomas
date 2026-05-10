import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Sparkles, CalendarRange, Box, Lock, Car, PencilRuler } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { useLanguage } from '@/src/lib/i18n';

const iconMap: Record<string, any> = {
  Globe, Sparkles, CalendarRange, Box, Lock, Car, PencilRuler
};

interface ServicesProps {
  hideHeader?: boolean;
}

export function Services({ hideHeader = false }: ServicesProps) {
  const { t, language } = useLanguage();
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const staticServices = [
    {
      icon_name: 'Globe',
      title: language === 'en' ? 'Business Websites' : 'Bedrijfswebsites',
      short_description: language === 'en' 
        ? 'Modern websites for companies that want to present their business professionally online. Built with clear pages, strong structure, fast loading and a design that fits the brand.'
        : 'Moderne websites voor bedrijven die zich online professioneel willen presenteren. Gebouwd met duidelijke pagina\'s, sterke structuur, snelle laadtijd en een design dat past bij het merk.',
    },
    {
      icon_name: 'Sparkles',
      title: language === 'en' ? 'Interactive Websites' : 'Interactieve Websites',
      short_description: language === 'en'
        ? 'Websites that feel alive with motion, smart forms, interactive sections, smooth transitions and clear customer flows.'
        : 'Websites die tot leven komen met beweging, slimme formulieren, interactieve secties, soepele overgangen en duidelijke klantflows.',
    },
    {
      icon_name: 'CalendarRange',
      title: language === 'en' ? 'Booking Systems' : 'Boekingssystemen',
      short_description: language === 'en'
        ? 'Online appointment and reservation systems for opticians, salons, restaurants, coaches, garages and service businesses.'
        : 'Online afspraak- en reserveringssystemen voor opticiens, salons, restaurants, coaches, garages en servicebedrijven.',
    },
    {
      icon_name: 'Box',
      title: language === 'en' ? 'Webapps' : 'Webapps',
      short_description: language === 'en'
        ? 'Custom web applications such as dashboards, internal tools, client portals, planning systems and lead management systems.'
        : 'Maatwerk webapplicaties zoals dashboards, interne tools, klantportalen, planningssystemen en leadbeheersystemen.',
    },
    {
      icon_name: 'Lock',
      title: language === 'en' ? 'CMS & Admin Portals' : 'CMS & Admin Portalen',
      short_description: language === 'en'
        ? 'Secure management environments where business owners can update content, manage appointments, view requests and control important website information.'
        : 'Beveiligde beheeromgevingen waar ondernemers content kunnen bijwerken, afspraken beheren, aanvragen bekijken en belangrijke website-informatie controleren.',
    },
    {
      icon_name: 'Car',
      title: language === 'en' ? 'Automotive Systems' : 'Automotive Systemen',
      short_description: language === 'en'
        ? 'Modern websites for car dealers, garages and automotive specialists. Built with vehicle pages, technical specifications, lead forms, appointment requests and admin tools to manage stock and customer enquiries.'
        : 'Moderne websites voor autodealers, garages en automotive specialisten. Gebouwd met voertuigpagina\'s, technische specificaties, leadformulieren, afspraakaanvragen en admin-tools om voorraad en klantvragen te beheren.',
    },
    {
      icon_name: 'PencilRuler',
      title: language === 'en' ? 'Website Redesigns' : 'Website Redesigns',
      short_description: language === 'en'
        ? 'For businesses that already have a website but need a faster, clearer, more modern and more professional version.'
        : 'Voor bedrijven die al een website hebben maar een snellere, duidelijkere, modernere en professionelere versie nodig hebben.',
    },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .eq('status', 'published')
          .order('sort_order', { ascending: true });

        if (error) {
          console.error('Services fetch error:', error);
          setServices(staticServices);
          return;
        }
        setServices(data && data.length > 0 ? data : staticServices);
      } catch (err) {
        console.error('Services fetch error:', err);
        setServices(staticServices);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [language]);
  return (
    <section id="services" className="py-32 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        {!hideHeader && (
          <div className="max-w-3xl mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              {t('services.title')} <span className="text-primary italic">{t('services.title.accent')}</span>
            </h2>
            <p className="text-white/60 text-lg">
              {t('services.subtitle')}
            </p>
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
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services.map((service, idx) => {
                const Icon = iconMap[service.icon_name] || iconMap.Globe;
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass p-8 rounded-3xl border-white/5 glass-hover group relative overflow-hidden"
                  >
                    {/* Subtle accent glow on hover */}
                    <div className="absolute inset-x-0 -bottom-10 h-20 bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 relative z-10">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-4 relative z-10">{service.title}</h3>
                    <p className="text-white/60 leading-relaxed text-sm relative z-10">
                      {service.short_description || service.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
