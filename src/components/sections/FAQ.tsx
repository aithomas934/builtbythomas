import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { useLanguage } from '@/src/lib/i18n';

export function FAQ() {
  const { t, language } = useLanguage();
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const localizedStaticFaqs = useMemo(() => [
    {
      question: language === 'en' ? "Can you build something for a car dealer or garage?" : "Kun je iets bouwen voor een autodealer of garage?",
      answer: language === 'en' 
        ? "Yes. Automotive websites are an important focus. Examples include vehicle inventory systems, car detail pages, test drive requests, trade-in forms, garage appointment requests and admin dashboards."
        : "Ja. Automotive websites zijn een belangrijk focuspunt. Voorbeelden zijn voorraadhoudende systemen, car detail pagina's, proefritaanvragen, inruilformulieren, garage-afspraakaanvragen en admin dashboards."
    },
    {
      question: language === 'en' ? "Can you build a booking system?" : "Kun je een boekingssysteem bouwen?",
      answer: language === 'en'
        ? "Yes. Booking and appointment flows can be built for businesses such as opticians, salons, restaurants, coaches, garages and service providers."
        : "Ja. Boekings- en afspraakflows kunnen worden gebouwd voor bedrijven zoals opticiens, salons, restaurants, coaches, garages en serviceproviders."
    },
    {
      question: language === 'en' ? "Can I update the website myself?" : "Kan ik de website zelf bijhouden?",
      answer: language === 'en'
        ? "Yes. If you want to manage content yourself, a CMS or admin portal can be added so you can update text, images, opening hours, services or specialized inventory info."
        : "Ja. Als je zelf content wilt beheren, kan er een CMS of admin portaal worden toegevoegd zodat je teksten, afbeeldingen, openingstijden, diensten of gespecialiseerde voorraadinformatie kunt bijwerken."
    },
    {
      question: language === 'en' ? "Can you improve an existing website?" : "Kun je een bestaande website verbeteren?",
      answer: language === 'en'
        ? "Yes. Existing websites can be redesigned, modernized, made faster, improved for mobile and expanded with new functionality like booking tools or customer portals."
        : "Ja. Bestaande websites kunnen worden herontworpen, gemoderniseerd, sneller gemaakt, verbeterd voor mobiel en uitgebreid met nieuwe functionaliteit zoals boekingstools of klantenportalen."
    },
    {
      question: language === 'en' ? "How do you handle website security?" : "Hoe ga je om met websitebeveiliging?",
      answer: language === 'en'
        ? "Security basics are always considered: clean code, safe form handling, validation, secure access principles and avoiding unnecessary dependencies. While no site is unhackable, I build responsibly from day one."
        : "Basisveiligheid wordt altijd meegenomen: schone code, veilige formulierafhandeling, validatie, veilige toegangsprincipes en het vermijden van onnodige dependencies. Hoewel geen enkele site onhanteerbaar is, bouw ik vanaf dag één verantwoord."
    }
  ], [language]);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const { data, error } = await supabase
          .from('faqs')
          .select('*')
          .eq('status', 'published')
          .order('sort_order', { ascending: true });

        if (error) {
          console.error('FAQ fetch error:', error);
          setFaqs(localizedStaticFaqs);
          return;
        }
        setFaqs(data && data.length > 0 ? data : localizedStaticFaqs);
      } catch (err) {
        console.error('FAQ fetch error:', err);
        setFaqs(localizedStaticFaqs);
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, [localizedStaticFaqs]);

  return (
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
          {t('faq.title')} <span className="text-primary italic">{t('faq.title.accent')}</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass rounded-[2rem] border-white/5 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-8 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-xl font-bold font-display">{faq.question || faq.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  className="w-10 h-10 rounded-full glass border-white/10 flex items-center justify-center text-primary"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-8 pb-8 text-white/60 leading-relaxed border-t border-white/5 pt-6">
                      {faq.answer || faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
