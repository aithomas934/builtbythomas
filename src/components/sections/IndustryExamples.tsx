import { motion } from 'framer-motion';
import { 
  Eye, Utensils, Scissors, Store, 
  Wrench, Car, Paintbrush, ArrowRight 
} from 'lucide-react';

const industries = [
  {
    icon: Eye,
    name: 'For Opticians',
    desc: 'Modern website with integrated booking flow for eye tests and lens services.',
    features: ['Eye test appointment form', 'Glasses service pages', 'Opening hours & location', 'Automatic confirmations'],
    color: 'text-blue-400'
  },
  {
    icon: Utensils,
    name: 'For Restaurants',
    desc: 'Lively atmosphere with digital menus and table reservation requests.',
    features: ['Menu management', 'Reservation form', 'Mobile-first design', 'Atmosphere gallery'],
    color: 'text-orange-400'
  },
  {
    icon: Scissors,
    name: 'For Salons',
    desc: 'Clean, elegant treatment overviews with automated appointment flows.',
    features: ['Treatment overview', 'Booking form', 'Before/after gallery', 'Client intake flow'],
    color: 'text-pink-400'
  },
  {
    icon: Store,
    name: 'For Boutiques',
    desc: 'Brand storytelling platforms to show collections and store vibes.',
    features: ['Brand story page', 'Collection highlights', 'Lookbook / Gallery', 'Store events & info'],
    color: 'text-indigo-400'
  },
  {
    icon: Wrench,
    name: 'For Garages',
    desc: 'Practical tools for APK, maintenance, and service appointment requests.',
    features: ['Maintenance booking', 'APK requests', 'Repair quote form', 'Customer status portal'],
    color: 'text-amber-400'
  },
  {
    icon: Car,
    name: 'For Car Dealers',
    desc: 'Premium inventory systems with detailed vehicle pages and lead management.',
    features: ['Inventory overview', 'Technical car specs', 'Engine audio player', 'Trade-in request'],
    color: 'text-blue-500'
  },
  {
    icon: Paintbrush,
    name: 'For Detailing Studios',
    desc: 'Visual-heavy websites to showcase high-end automotive craftsmanship.',
    features: ['Before/after slider', 'Service pakages', 'Project gallery', 'Project inquiry manager'],
    color: 'text-emerald-400'
  }
];

export function IndustryExamples() {
  return (
    <section className="py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">Examples by industry</h2>
          <p className="text-white/60 text-lg">
            Concept examples of how builtbythomas.nl can help specific business types work smarter online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, idx) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-[2.5rem] border-white/5 relative group transition-all duration-500 hover:border-white/20"
            >
              <div className={`w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${industry.color}`}>
                <industry.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-3">{industry.name}</h3>
              <p className="text-white/40 text-sm mb-6 leading-relaxed">
                {industry.desc}
              </p>

              <div className="space-y-3 mb-8">
                {industry.features.map(f => (
                  <div key={f} className="flex items-center gap-3 text-xs text-white/60 group-hover:text-white/80 transition-colors">
                    <ArrowRight className="w-3 h-3 text-primary" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 rounded-full glass border-white/10 flex items-center justify-center text-primary group-hover:rotate-45 transition-transform">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
