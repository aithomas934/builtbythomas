import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/50 border-t border-white/10 pt-20 pb-10 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter mb-6 block">
              builtbythomas<span className="text-primary">.nl</span>
            </Link>
            <p className="text-white/60 max-w-sm mb-8">
              High-end web development and design for brands that refuse to settle for templates. 
              Creating modern, interactive, and secure digital experiences.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  whileHover={{ 
                    y: -5, 
                    scale: 1.1,
                    color: '#3b82f6',
                  }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 transition-all border border-white/5"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4">
              {[
                { name: 'Business Websites', href: '/services' },
                { name: 'Interactive Websites', href: '/services' },
                { name: 'Booking Systems', href: '/services' },
                { name: 'Webapps & Portals', href: '/services' },
                { name: 'Automotive Systems', href: '/services' },
                { name: 'Website Redesigns', href: '/services' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-white/60 hover:text-primary transition-colors text-sm">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', href: '/' },
                { name: 'Work', href: '/work' },
                { name: 'Process', href: '/process' },
                { name: 'About', href: '/about' },
                { name: 'Contact', href: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-white/60 hover:text-primary transition-colors text-sm">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-white/40 text-sm">
            © {currentYear} builtbythomas.nl. All rights reserved.
          </p>
          <p className="text-white/40 text-sm italic">
            Built with care by Thomas.
          </p>
          <div className="flex gap-8 text-sm text-white/40">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
