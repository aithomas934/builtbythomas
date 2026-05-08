import { motion } from 'framer-motion';
import { Shield, ShieldAlert, Code2, Database, Zap, Fingerprint } from 'lucide-react';

const securityFeatures = [
  { icon: Code2, title: 'Clean Architecture', desc: 'Built with maintainable code to reduce technical debt and exposure.' },
  { icon: ShieldAlert, title: 'Safe Form Handling', desc: 'Deep input validation to prevent SQL injection and cross-site scripting.' },
  { icon: Fingerprint, title: 'Authentication', desc: 'Secure login structures and role-based access for your tools.' },
  { icon: Database, title: 'Sanitized Data', desc: 'Ensuring customer data is handled according to modern standards.' },
  { icon: Zap, title: 'Minimal Bloat', desc: 'Few dependencies mean fewer vulnerabilities and faster speeds.' },
  { icon: Shield, title: 'Privacy First', desc: 'GDPR-conscious structures built into every project by default.' },
];

export function Security() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6 border border-primary/20"
          >
            <Shield className="w-8 h-8" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Built with <span className="text-primary italic">security</span> in mind</h2>
          <p className="text-white/60 text-lg leading-relaxed">
            A beautiful website is useless if it's not secure. I build with defensive logic 
            from the ground up, ensuring your business and your customers are protected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {securityFeatures.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl border border-white/5 bg-white/[0.02]"
            >
              <feat.icon className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 glass rounded-3xl border-primary/20 text-center max-w-4xl mx-auto">
          <p className="text-white/80 italic">
            "A secure website starts with the basics done properly. I build with clean code, careful form handling, secure access, minimal unnecessary dependencies and a structure that reduces common risks."
          </p>
        </div>
      </div>
    </section>
  );
}
