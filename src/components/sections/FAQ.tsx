import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { supabase } from '@/src/lib/supabase';

const staticFaqs = [
  {
    question: "Do you build webshops?",
    answer: "No. builtbythomas.nl does not focus on webshops or e-commerce stores. The focus is on business websites, booking systems, portals, dashboards, automotive inventory systems and custom webapps."
  },
  {
    question: "Can you build something for a car dealer or garage?",
    answer: "Yes. Automotive websites are an important focus. Examples include vehicle inventory systems, car detail pages, test drive requests, trade-in forms, garage appointment requests and admin dashboards."
  },
  {
    question: "Can you build a booking system?",
    answer: "Yes. Booking and appointment flows can be built for businesses such as opticians, salons, restaurants, coaches, garages and service providers."
  },
  {
    question: "Can I update the website myself?",
    answer: "Yes. If you want to manage content yourself, a CMS or admin portal can be added so you can update text, images, opening hours, services or specialized inventory info."
  },
  {
    question: "Can you improve an existing website?",
    answer: "Yes. Existing websites can be redesigned, modernized, made faster, improved for mobile and expanded with new functionality like booking tools or customer portals."
  },
  {
    question: "How do you handle website security?",
    answer: "Security basics are always considered: clean code, safe form handling, validation, secure access principles and avoiding unnecessary dependencies. While no site is unhackable, I build responsibly from day one."
  }
];

export function FAQ() {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
          setFaqs(staticFaqs);
          return;
        }
        setFaqs(data && data.length > 0 ? data : staticFaqs);
      } catch (err) {
        console.error('FAQ fetch error:', err);
        setFaqs(staticFaqs);
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, []);

  return (
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
          Common <span className="text-primary italic">questions</span>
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
