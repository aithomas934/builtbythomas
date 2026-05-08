import { motion } from 'framer-motion';
import { Layout, ShoppingCart, Laptop, Calendar, ShieldCheck, RefreshCw } from 'lucide-react';

const valuePoints = [
  { icon: Layout, text: 'Custom websites' },
  { icon: Laptop, text: 'Webapps & portals' },
  { icon: Calendar, text: 'Booking systems' },
  { icon: ShoppingCart, text: 'Webshops' },
  { icon: ShieldCheck, text: 'Secure dev' },
  { icon: RefreshCw, text: 'Fast performance' },
];

export function TrustStrip() {
  return (
    <div className="py-12 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {valuePoints.map((point, index) => (
            <motion.div
              key={point.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <point.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors tracking-tight uppercase">
                {point.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
