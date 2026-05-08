import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { 
  Monitor, Sparkles, CalendarRange, Cpu, 
  Lock, Car, PencilRuler, HelpCircle, 
  Layers, Package, CheckCircle2,
  ArrowRight, Send, Mail, User, Building2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { supabase } from '@/src/lib/supabase';
import { useForm } from 'react-hook-form';

type CalcFormData = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const projectTypes = [
  { id: 'business', label: 'Business Website', icon: Monitor },
  { id: 'interactive', label: 'Interactive Website', icon: Sparkles },
  { id: 'booking', label: 'Booking System', icon: CalendarRange },
  { id: 'webapp', label: 'Webapp / Portal', icon: Cpu },
  { id: 'admin', label: 'CMS / Admin Portal', icon: Lock },
  { id: 'automotive', label: 'Automotive Inventory', icon: Car },
  { id: 'redesign', label: 'Website Redesign', icon: PencilRuler },
  { id: 'unknown', label: 'Not sure yet', icon: HelpCircle },
];

const pageCounts = [
  { id: '1', label: '1 Page', val: 1 },
  { id: '5', label: '2-5 Pages', val: 5 },
  { id: '10', label: '6-10 Pages', val: 10 },
  { id: 'plus', label: '10+ Pages', val: 15 },
];

const features = [
  { id: 'contact', label: 'Contact Form' },
  { id: 'intake', label: 'Intake Form' },
  { id: 'booking', label: 'Booking System' },
  { id: 'reservation', label: 'Reservation Request' },
  { id: 'cms', label: 'CMS / Admin Portal' },
  { id: 'portal', label: 'Customer Portal' },
  { id: 'auth', label: 'Secure Login' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'upload', label: 'File Upload' },
  { id: 'inventory', label: 'Automotive Inventory' },
  { id: 'leads', label: 'Lead Management' },
  { id: 'email', label: 'Email Confirmations' },
  { id: 'multilingual', label: 'Multilingual' },
];

export function ProjectCalculator() {
  const [selectedType, setSelectedType] = useState('business');
  const [selectedPages, setSelectedPages] = useState('5');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm<CalcFormData>();
  
  const toggleFeature = (id: string) => {
    setSelectedFeatures(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    let size = 'Small';
    let pkg = 'Starter Website';
    
    const complexity = selectedFeatures.length + (selectedPages === '10' ? 3 : selectedPages === 'plus' ? 6 : 1);
    
    if (selectedType === 'webapp' || selectedType === 'automotive' || selectedType === 'booking' || selectedFeatures.includes('auth') || selectedFeatures.includes('dashboard')) {
      size = 'Large / Custom';
      pkg = 'Custom Webapp';
    } else if (complexity > 6 || selectedPages === '10' || selectedPages === 'plus') {
      size = 'Medium';
      pkg = 'Business Website';
    } else if (selectedType === 'redesign') {
      size = 'Medium';
      pkg = 'Website Redesign';
    }

    return { size, pkg };
  }, [selectedType, selectedPages, selectedFeatures]);

  const onSubmit = async (data: CalcFormData) => {
    setLoading(true);
    try {
      const { error } = await supabase.from('calculator_submissions').insert([{
        project_type: selectedType,
        number_of_pages: selectedPages,
        selected_functionality: selectedFeatures,
        estimated_project_size: estimate.size,
        suggested_package: estimate.pkg,
        name: data.name,
        email: data.email,
        company: data.company,
        message: data.message,
        status: 'new'
      }]);

      if (error) {
        console.error('Calculator submission error:', error);
        alert('Error sending estimation. Please try again.');
        return;
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      console.error('Calculator submission error:', err);
      alert('Error sending estimation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">Estimate your project</h2>
          <p className="text-white/60 text-lg">
            A modern configurator to give you a quick indication of project scope and suggested approach.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Configurator */}
          <div className="lg:col-span-2 space-y-12">
            {/* Step 1 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">1</div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-white/80">Project Type</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {projectTypes.map(type => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={cn(
                      "p-5 rounded-2xl border transition-all flex flex-col items-center gap-3 text-center group",
                      selectedType === type.id 
                        ? "bg-primary/20 border-primary shadow-[0_0_20px_rgba(59,130,246,0.2)]" 
                        : "glass border-white/5 hover:border-white/20"
                    )}
                  >
                    <type.icon className={cn("w-6 h-6 transition-colors", selectedType === type.id ? "text-primary" : "text-white/20 group-hover:text-white/40")} />
                    <span className="text-[10px] font-bold uppercase text-white/60">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">2</div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-white/80">Number of Pages</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {pageCounts.map(count => (
                  <button
                    key={count.id}
                    onClick={() => setSelectedPages(count.id)}
                    className={cn(
                      "p-4 rounded-xl border transition-all text-sm font-bold",
                      selectedPages === count.id 
                        ? "bg-primary text-white border-primary" 
                        : "glass border-white/5 text-white/40 hover:border-white/10"
                    )}
                  >
                    {count.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">3</div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-white/80">Features & Functionality</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {features.map(f => (
                  <button
                    key={f.id}
                    onClick={() => toggleFeature(f.id)}
                    className={cn(
                      "px-4 py-2 rounded-full border text-[10px] font-bold uppercase transition-all flex items-center gap-2",
                      selectedFeatures.includes(f.id)
                        ? "bg-primary/30 border-primary text-white"
                        : "glass border-white/5 text-white/40 hover:border-white/20"
                    )}
                  >
                    {selectedFeatures.includes(f.id) && <CheckCircle2 className="w-3 h-3 text-primary" />}
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Sidebar */}
          <div className="sticky top-32">
            <motion.div
              layout
              className="glass p-10 rounded-[3rem] border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl pointer-events-none" />
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-10">Initial Indication</h4>
              
              <div className="space-y-8 mb-12">
                <div>
                  <div className="text-white/40 text-[10px] uppercase font-bold mb-2 flex items-center gap-2">
                    <Layers className="w-3 h-3" />
                    Estimated Size
                  </div>
                  <div className="text-3xl font-display font-bold text-white tracking-tight">{estimate.size}</div>
                </div>

                <div>
                  <div className="text-white/40 text-[10px] uppercase font-bold mb-2 flex items-center gap-2">
                    <Package className="w-3 h-3" />
                    Suggested Package
                  </div>
                  <div className="text-xl font-bold text-primary italic">{estimate.pkg}</div>
                </div>
              </div>

              <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 mb-10">
                <p className="text-[10px] text-white/40 italic leading-relaxed">
                  This is only an indication based on your selections. Fill in the details to send your calculation for a formal quote.
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-8 glass border-primary/20 bg-primary/5 rounded-[2rem] text-center"
                >
                  <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-4" />
                  <p className="text-sm font-bold mb-2">Details Sent!</p>
                  <p className="text-[10px] text-white/60">I will review your estimation and reach out soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                    <input 
                      {...register('name', { required: true })}
                      placeholder="Your Name" 
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                    <input 
                      {...register('email', { required: true })}
                      placeholder="Email" 
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs"
                    />
                  </div>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                    <input 
                      {...register('company')}
                      placeholder="Company" 
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs"
                    />
                  </div>
                  <textarea 
                    {...register('message')}
                    placeholder="Short message (optional)" 
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl glass border-white/5 focus:border-primary/50 outline-none text-xs resize-none"
                  />
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    type="submit"
                    className="w-full py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-[0_20px_50px_-15px_rgba(59,130,246,0.3)] disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send calculation'}
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
