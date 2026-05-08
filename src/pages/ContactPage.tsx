import { Contact } from '../components/sections/Contact';
import { FAQ } from '../components/sections/FAQ';
import { motion } from 'framer-motion';

export function ContactPage() {
  return (
    <div className="pt-20">
      <motion.section 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 bg-white/[0.02]"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic">Get in touch</h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            Ready to start a new project or just want to explore the possibilities?
          </p>
        </div>
      </motion.section>
      <Contact />
      <FAQ />
    </div>
  );
}
