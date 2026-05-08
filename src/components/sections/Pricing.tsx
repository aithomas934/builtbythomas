import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const packages = [
  {
    name: 'Starter Website',
    price: 'From €750',
    for: 'Small businesses that want to look professional online without complex functionality.',
    includes: [
      'Modern one-page or small site',
      'Responsive design',
      'Contact form',
      'Basic SEO setup',
      'Fast loading structure',
      'Mobile-friendly layout',
      'Domain/hosting connection',
      'Basic launch support'
    ],
    cta: 'Start with a website'
  },
  {
    name: 'Business Website',
    price: 'From €1,500',
    for: 'Businesses that need a complete website with multiple pages and stronger conversion flow.',
    includes: [
      'Custom multi-page website',
      'Service pages',
      'Contact/intake forms',
      'Strong homepage structure',
      'SEO-friendly page setup',
      'Responsive design',
      'Clear calls-to-action',
      'Optional CMS structure',
      'Analytics-ready setup',
      'Launch support'
    ],
    cta: 'Build a business website',
    popular: true
  },
  {
    name: 'Custom Webapp',
    price: 'Price on request',
    for: 'Businesses that need more than a website, such as booking systems or automotive inventory.',
    includes: [
      'Custom functionality',
      'Dashboard or portal',
      'Secure login structure',
      'Forms and data handling',
      'Admin management tools',
      'Database structure',
      'Custom user flows',
      'Rigorous testing',
      'Scalable technical setup'
    ],
    cta: 'Discuss a webapp'
  },
  {
    name: 'Website Redesign',
    price: 'From €1,000',
    for: 'Businesses with an outdated, slow or unclear website that needs a modern rebuild.',
    includes: [
      'New visual direction',
      'Improved mobile layout',
      'Better structure',
      'Faster loading',
      'Clearer contact flow',
      'Modern animations',
      'Existing content improvement'
    ],
    cta: 'Improve my website'
  }
];

export function Pricing() {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">Packages</h2>
          <p className="text-white/60 text-lg">
            Straightforward pricing starting points. Every project is unique and tailored to your specific technical needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass p-8 rounded-[2.5rem] border-white/5 relative flex flex-col h-full ${
                pkg.popular ? 'border-primary/30 ring-1 ring-primary/20 bg-primary/[0.03]' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                <div className="text-3xl font-display font-bold text-primary mb-4">{pkg.price}</div>
                <p className="text-xs text-white/40 leading-relaxed min-h-[40px] italic">
                  {pkg.for}
                </p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {pkg.includes.map(item => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-xs text-white/60">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="w-full">
                <button className={`w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 group ${
                  pkg.popular ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'glass border-white/10 hover:border-white/30 text-white'
                }`}>
                  {pkg.cta}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 glass rounded-[2rem] border-white/5 bg-white/[0.01] text-center max-w-4xl mx-auto">
          <p className="text-sm text-white/40 leading-relaxed">
            Every project is different. Prices are starting points and depend on the number of pages, features, content complexity and technical requirements. 
            All projects include a high-end design phase and performance optimization as standard.
          </p>
        </div>
      </div>
    </section>
  );
}
