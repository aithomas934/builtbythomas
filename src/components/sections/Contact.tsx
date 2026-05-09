import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Mail, MessageSquare, Send, CheckCircle2, 
  Monitor, Cpu, Calendar, Sparkles, 
  Car, PencilRuler, ArrowLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';
import { supabase } from '@/src/lib/supabase';
import { useLanguage } from '@/src/lib/i18n';

type FormData = {
  name: string;
  email: string;
  company: string;
  websiteUrl?: string;
  message: string;
};

export function Contact() {
  const { language } = useLanguage();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [selectedHelp, setSelectedHelp] = useState<string>('business');
  const [selectedBusiness, setSelectedBusiness] = useState<string>('Optician');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const helpOptions = [
    { id: 'business', label: language === 'en' ? 'New business website' : 'Nieuwe bedrijfswebsite', icon: Monitor },
    { id: 'interactive', label: language === 'en' ? 'Interactive website' : 'Interactieve website', icon: Sparkles },
    { id: 'redesign', label: language === 'en' ? 'Website redesign' : 'Website herontwerp', icon: PencilRuler },
    { id: 'booking', label: language === 'en' ? 'Booking system' : 'Boekingssysteem', icon: Calendar },
    { id: 'portal', label: language === 'en' ? 'Dashboard / portal' : 'Dashboard / portaal', icon: Cpu },
    { id: 'automotive', label: language === 'en' ? 'Automotive website' : 'Automotive website', icon: Car },
    { id: 'inventory', label: language === 'en' ? 'Automotive inventory system' : 'Automotive voorraadsysteem', icon: Car },
    { id: 'garage', label: language === 'en' ? 'Garage appointment system' : 'Garage afsprakensysteem', icon: Calendar },
    { id: 'not_sure', label: language === 'en' ? 'I am not sure yet' : 'Ik weet het nog niet zeker', icon: Sparkles },
  ];

  const businessTypes = language === 'en' 
    ? ['Optician', 'Restaurant', 'Salon', 'Local store', 'Fashion boutique', 'Personal trainer / coach', 'Garage', 'Car dealer', 'Detailing / wrapping company', 'Automotive specialist', 'Other']
    : ['Opticien', 'Restaurant', 'Salon', 'Lokale winkel', 'Mode boutique', 'Personal trainer / coach', 'Garage', 'Autodealer', 'Detailing / wrapping bedrijf', 'Automotive specialist', 'Anders'];

  const featureOptions = language === 'en'
    ? ['Contact form', 'Booking form', 'Reservation request', 'Admin dashboard', 'CMS', 'Customer portal', 'Vehicle inventory', 'File upload', 'Lead management', 'Automatic email confirmation', 'Not sure yet']
    : ['Contactformulier', 'Boekingsformulier', 'Reserveringsaanvraag', 'Admin dashboard', 'CMS', 'Klantenportaal', 'Voertuigvoorraad', 'Bestandsupload', 'Leadbeheer', 'Automatische e-mailbevestiging', 'Nog niet zeker'];
  
  const { register, handleSubmit } = useForm<FormData>();
  
  const toggleFeature = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
    );
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const { error } = await supabase.from('contact_submissions').insert([{
        name: data.name,
        email: data.email,
        company: data.company,
        website_url: data.websiteUrl,
        message: data.message,
        business_type: selectedBusiness,
        project_type: selectedHelp,
        selected_features: selectedFeatures,
        status: 'new'
      }]);

      if (error) {
        console.error('Submission error:', error);
        alert(language === 'en' ? 'Something went wrong. Please try again or email info@builtbythomas.nl' : 'Er ging iets mis. Probeer het opnieuw of mail info@builtbythomas.nl');
        return;
      }
      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      alert(language === 'en' ? 'Something went wrong. Please try again or email info@builtbythomas.nl' : 'Er ging iets mis. Probeer het opnieuw of mail info@builtbythomas.nl');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-32 overflow-hidden">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-[3rem] p-16 text-center border-primary/30 relative"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 blur-3xl" />
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary mx-auto mb-8 relative z-10">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-display font-bold mb-4">{language === 'en' ? 'Request sent!' : 'Aanvraag verzonden!'}</h2>
            <p className="text-white/60 text-lg mb-10 max-w-md mx-auto">
              {language === 'en' 
                ? "Thanks for reaching out. I'll review your project details and get back to you within 24 hours."
                : "Bedankt voor je bericht. Ik bekijk je projectdetails en neem binnen 24 uur contact met je op."}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
              }}
              className="px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-shadow"
            >
              {language === 'en' ? 'Back to form' : 'Terug naar formulier'}
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-20">
          {/* Info Side */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 italic">
                {language === 'en' ? 'Tell me what you' : 'Vertel me wat je'} <span className="text-primary italic">{language === 'en' ? 'want to build' : 'wilt bouwen'}</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                {language === 'en' 
                  ? 'Whether you need a modern website, booking system, dashboard, admin portal or automotive inventory system—builtbythomas.nl can help turn the idea into a clean, modern and practical online experience.'
                  : 'Of je nu een moderne website, boekingssysteem, dashboard, admin portaal of automotive voorraadsysteem nodig hebt—builtbythomas.nl kan helpen de gedachte om te zetten in een schone, moderne en praktische online ervaring.'}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">{language === 'en' ? 'Direct Line' : 'Directe Lijn'}</p>
                  <p className="text-xl font-bold">info@builtbythomas.nl</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Social</p>
                  <p className="text-xl font-bold">@builtbythomas</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 glass rounded-[2rem] border-primary/20 bg-primary/5">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                {language === 'en' ? 'Personal Focus' : 'Persoonlijke Focus'}
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                {language === 'en' 
                  ? "I handle every line of code myself. This ensures your project is built with a level of attention to detail that generic agencies can't match."
                  : "Ik behandel elke regel code zelf. Dit zorgt ervoor dat jouw project wordt gebouwd met een niveau van aandacht voor detail dat generieke bureaus niet kunnen evenaren."}
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3">
            <div className="glass rounded-[3rem] p-10 border-white/5">
              {/* Progress Bar */}
              <div className="flex justify-between mb-12">
                {[1, 2, 3, 4].map((s) => (
                  <div 
                    key={s}
                    className={cn(
                      "h-1 flex-1 mx-1 rounded-full transition-all duration-500",
                      s <= step ? "bg-primary" : "bg-white/10"
                    )}
                  />
                ))}
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <label className="text-lg font-bold text-white block">
                        {language === 'en' ? 'Step 1: What do you need help with?' : 'Stap 1: Waar heb je hulp bij nodig?'}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {helpOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedHelp(opt.id)}
                            className={cn(
                              "p-4 rounded-2xl border transition-all flex items-center gap-4 text-left",
                              selectedHelp === opt.id 
                                ? "bg-primary/20 border-primary text-white shadow-[0_0_20px_rgba(59,130,246,0.1)]" 
                                : "glass border-white/5 text-white/40 hover:border-white/20"
                            )}
                          >
                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", selectedHelp === opt.id ? "bg-primary text-white" : "bg-white/5")}>
                              <opt.icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-bold uppercase">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <label className="text-lg font-bold text-white block">
                        {language === 'en' ? 'Step 2: What type of business do you have?' : 'Stap 2: Wat voor type bedrijf heb je?'}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {businessTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedBusiness(type)}
                            className={cn(
                              "px-6 py-3 rounded-full border text-xs font-bold transition-all",
                              selectedBusiness === type 
                                ? "bg-primary text-white border-primary" 
                                : "glass border-white/5 text-white/40 hover:border-white/20"
                            )}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <label className="text-lg font-bold text-white block">
                        {language === 'en' ? 'Step 3: What features do you need?' : 'Stap 3: Welke functies heb je nodig?'}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {featureOptions.map((feat) => (
                          <button
                            key={feat}
                            type="button"
                            onClick={() => toggleFeature(feat)}
                            className={cn(
                              "px-6 py-3 rounded-full border text-xs font-bold transition-all flex items-center gap-2",
                              selectedFeatures.includes(feat) 
                                ? "bg-primary/20 border-primary text-white" 
                                : "glass border-white/5 text-white/40 hover:border-white/20"
                            )}
                          >
                            {selectedFeatures.includes(feat) && <CheckCircle2 className="w-3 h-3 text-primary" />}
                            {feat}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <label className="text-lg font-bold text-white block">
                        {language === 'en' ? 'Step 4: Contact details' : 'Stap 4: Contactgegevens'}
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                          {...register('name', { required: true })}
                          placeholder={language === 'en' ? 'Your Name' : 'Jouw Naam'}
                          className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20"
                        />
                        <input
                          {...register('email', { required: true })}
                          placeholder={language === 'en' ? 'Email Address' : 'E-mailadres'}
                          className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                          {...register('company')}
                          placeholder={language === 'en' ? 'Company' : 'Bedrijf'}
                          className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20"
                        />
                        <input
                          {...register('websiteUrl')}
                          placeholder={language === 'en' ? 'Current Website (optional)' : 'Huidige website (optioneel)'}
                          className="w-full px-6 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none transition-all placeholder:text-white/20"
                        />
                      </div>
                      <textarea
                        {...register('message', { required: true })}
                        rows={4}
                        placeholder={language === 'en' ? 'Tell me more about your vision...' : 'Vertel me meer over je visie...'}
                        className="w-full px-6 py-4 rounded-3xl glass border-white/5 focus:border-primary/50 outline-none transition-all resize-none placeholder:text-white/20"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-12 flex justify-between items-center">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="flex items-center gap-2 text-white/40 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {language === 'en' ? 'Back' : 'Terug'}
                    </button>
                  ) : <div />}

                  {step < 4 ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setStep(step + 1)}
                      className="px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20"
                    >
                      {language === 'en' ? 'Next step' : 'Volgende stap'}
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  ) : (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        disabled={loading}
                        className="px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-50"
                      >
                        {loading ? (language === 'en' ? 'Sending...' : 'Verzenden...') : (language === 'en' ? 'Send project request' : 'Projectaanvraag versturen')}
                        <Send className="w-4 h-4" />
                      </motion.button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


