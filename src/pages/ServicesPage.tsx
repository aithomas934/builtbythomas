import { Services } from '../components/sections/Services';
import { Security } from '../components/sections/Security';
import { FinalCTA } from '../components/sections/FinalCTA';
import { motion } from 'framer-motion';

export function ServicesPage() {
  return (
    <div className="pt-20">
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic">Services</h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            From strategic concept to technical execution—I build tools that make your business work smarter.
          </p>
        </div>
      </motion.section>
      <Services />
      <Security />
      <FinalCTA />
    </div>
  );
}
