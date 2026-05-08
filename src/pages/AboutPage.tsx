import { About } from '../components/sections/About';
import { Testimonials } from '../components/sections/Testimonials';
import { FinalCTA } from '../components/sections/FinalCTA';
import { motion } from 'framer-motion';

export function AboutPage() {
  return (
    <div className="pt-20">
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic">About</h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            The philosophy behind builtbythomas.nl—where logic meets high-end digital design.
          </p>
        </div>
      </motion.section>
      <About />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
