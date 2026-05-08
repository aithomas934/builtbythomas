import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jansen',
    role: 'Owner, Bloom Boutique',
    content: "Thomas didn't just build a website; he built a shopping experience. Our online sales increased by 40% in the first two months because the site is so fast and easy to navigate.",
    stars: 5,
  },
  {
    name: 'Mark de Vries',
    role: 'Founder, Vision Optique',
    content: 'The booking system Thomas created for our practice is flawless. It has saved our reception team hours of work every week and our clients love the professional look.',
    stars: 5,
  },
  {
    name: 'Elena Rossi',
    role: 'Chef, Trattoria Bella',
    content: 'A website that finally captures the atmosphere of our restaurant. It feels alive, interactive, and works perfectly on every mobile device our customers use.',
    stars: 5,
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Trusted by <span className="text-primary italic">entrepreneurs</span>
          </h2>
          <p className="text-white/60 text-lg">
            What business owners say about working with builtbythomas.nl. 
            Real projects, real results, real impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5 relative group"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-primary/10 transition-colors" />
              
              <p className="text-white/80 italic mb-8 relative z-10 leading-relaxed">
                "{t.content}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-xs text-white/40 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
