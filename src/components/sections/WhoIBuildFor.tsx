import { motion } from 'framer-motion';
import { 
  Eye, Utensils, Scissors, Store, Briefcase, 
  Dumbbell, GraduationCap, Car, Shield, 
  Wrench, Sparkles, Zap, Building2, Paintbrush
} from 'lucide-react';

const targets = [
  { name: 'Opticians', icon: Eye, desc: 'Professional sites with eye-test booking flows.' },
  { name: 'Restaurants', icon: Utensils, desc: 'Lively menus and table reservation systems.' },
  { name: 'Salons', icon: Scissors, desc: 'Elegant service pages and online booking.' },
  { name: 'Local Stores', icon: Store, desc: 'Brand-focused websites for physical locations.' },
  { name: 'Boutiques', icon: Briefcase, desc: 'Premium brand presentation for fashion labels.' },
  { name: 'Personal Trainers', icon: Dumbbell, desc: 'Booking and client conversion platforms.' },
  { name: 'Coaches', icon: GraduationCap, desc: 'Authority-building sites with intake forms.' },
  { name: 'Garages', icon: Wrench, desc: 'APK, repair, and maintenance appointment tools.' },
  { name: 'Car Dealers', icon: Car, desc: 'High-end inventory and lead generation systems.' },
  { name: 'Detailing Centers', icon: Shield, desc: 'Visual project galleries and quote flows.' },
  { name: 'Wrapping Studios', icon: Paintbrush, desc: 'Before/after sliders and service packages.' },
  { name: 'Small Brands', icon: Zap, desc: 'Modern digital identities for emerging brands.' },
  { name: 'Startups', icon: Building2, desc: 'Scalable technical foundations for new ventures.' },
  { name: 'Entrepreneurs', icon: Sparkles, desc: 'Clear, Conversion-focused personal platforms.' },
];

export function WhoIBuildFor() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Who I <span className="text-primary italic">build for</span>
          </h2>
          <p className="text-white/60 text-lg">
            Whether you run a local clinic, a restaurant, or an automotive center—I build tools that fit your business.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {targets.map((target, idx) => (
            <motion.div
              key={target.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-3xl border-white/5 flex flex-col items-center text-center group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                <target.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm mb-2">{target.name}</h4>
              <p className="text-[10px] text-white/40 leading-relaxed max-w-[140px]">
                {target.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
