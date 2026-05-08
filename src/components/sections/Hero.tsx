import { motion } from 'framer-motion';
import { ArrowUpRight, MousePointer2, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 15, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px]"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Available for new projects
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-8">
              Modern websites and <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent italic">smart webapps</span> for businesses that want more than a template.
            </h1>
            
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-lg leading-relaxed">
              From opticians and salons to car dealers and garages—I build modern websites and practical webapps that help businesses work smarter online.
            </p>

            <div className="flex flex-col sm:row items-center gap-4">
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 group transition-shadow hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.6)]"
                >
                  Start a project
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </Link>
              <Link to="/work" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-8 py-4 glass text-white rounded-full font-bold flex items-center justify-center gap-2 glass-hover"
                >
                  View work
                  <Play className="w-4 h-4 fill-white" />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            {/* Visual Representation of a Modern Web App */}
            <div className="relative w-full aspect-square">
              {/* Floating Browser Mockup */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-0 w-3/4 h-3/5 glass rounded-3xl p-6 shadow-2xl skew-x-[-10deg] rotate-[-5deg] border-white/20"
              >
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-3/4 bg-white/10 rounded-full" />
                  <div className="h-4 w-1/2 bg-white/10 rounded-full" />
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="h-20 bg-primary/20 rounded-2xl border border-primary/30" />
                    <div className="h-20 bg-secondary/20 rounded-2xl border border-secondary/30" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Stat Card */}
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 right-0 w-1/2 glass rounded-2xl p-4 shadow-xl rotate-[10deg] border-white/20"
              >
                <div className="text-xs text-white/40 mb-1">Weekly Performance</div>
                <div className="text-2xl font-bold text-primary">+82.4%</div>
                <div className="mt-4 flex items-end gap-1 h-12">
                  {[4, 7, 5, 8, 3, 9, 6].map((h, i) => (
                    <div key={i} className="flex-1 bg-primary/40 rounded-t-sm" style={{ height: `${h * 10}%` }} />
                  ))}
                </div>
              </motion.div>

              {/* Interaction Hint */}
              <motion.div
                animate={{ 
                  x: [0, 10, 0],
                  y: [0, 10, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-[20%] right-[30%] text-primary/80"
              >
                <MousePointer2 className="w-8 h-8 filter drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
