import { motion } from 'framer-motion';
import { Layout, Laptop, Calendar, ShieldCheck, RefreshCw, BarChart3 } from 'lucide-react';
import { useLanguage } from '@/src/lib/i18n';

export function TrustStrip() {
  const { language } = useLanguage();

  const valuePoints = [
    { icon: Layout, text: language === 'en' ? 'Custom websites' : 'Maatwerk websites' },
    { icon: Laptop, text: language === 'en' ? 'Admin portals' : 'Admin portalen' },
    { icon: BarChart3, text: language === 'en' ? 'Dashboards' : 'Dashboards' },
    { icon: Calendar, text: language === 'en' ? 'Booking systems' : 'Boekingssystemen' },
    { icon: ShieldCheck, text: language === 'en' ? 'Secure dev' : 'Beveiligde dev' },
    { icon: RefreshCw, text: language === 'en' ? 'Fast performance' : 'Snelle performance' },
  ];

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
              <span className="text-[10px] sm:text-xs font-bold text-white/50 group-hover:text-white transition-colors tracking-widest uppercase">
                {point.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
