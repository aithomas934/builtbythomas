import { SEO } from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { 
  ArrowRight, ArrowLeft, Check, 
  Layout, Laptop, ShoppingCart, 
  Calendar, ShieldCheck, Mail, 
  Building2, Users, Rocket,
  Search, Code2, Database,
  ArrowUpRight, Target, Sparkles
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/src/lib/i18n';
import { Link } from 'react-router-dom';

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export function CalculatorPage() {
  const { language } = useLanguage();
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    business_type: '',
    project_type: '',
    selected_features: [] as string[],
    page_count: '',
    timeline: '',
    budget: '',
    name: '',
    company: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const steps = [
    { id: 1, title: language === 'en' ? 'Industry' : 'Branche', icon: Building2 },
    { id: 2, title: language === 'en' ? 'Type' : 'Type', icon: Laptop },
    { id: 3, title: language === 'en' ? 'Features' : 'Features', icon: Target },
    { id: 4, title: language === 'en' ? 'Size' : 'Omvang', icon: Layout },
    { id: 5, title: language === 'en' ? 'Deadline' : 'Deadline', icon: Calendar },
    { id: 6, title: language === 'en' ? 'Budget' : 'Budget', icon: Rocket },
    { id: 7, title: language === 'en' ? 'Details' : 'Gegevens', icon: Users }
  ];

  const handleNext = () => setStep(s => Math.min(s + 1, 7) as Step);
  const handleBack = () => setStep(s => Math.max(s - 1, 1) as Step);

  const calculateEstimate = () => {
    let base = 750;
    if (formData.project_type === 'Interactive website') base = 1250;
    if (formData.project_type === 'Booking system') base = 1750;
    if (formData.project_type === 'Webapp') base = 2500;
    if (formData.project_type === 'Automotive inventory system') base = 2250;

    const featurePrice = formData.selected_features.length * 150;
    
    let pageMultiplier = 1;
    if (formData.page_count === '4-6') pageMultiplier = 1.2;
    if (formData.page_count === '7-10') pageMultiplier = 1.5;
    if (formData.page_count === '10+') pageMultiplier = 2;

    const total = (base + featurePrice) * pageMultiplier;
    return {
      min: Math.floor(total / 100) * 100,
      max: Math.ceil((total * 1.3) / 100) * 100
    };
  };

  const getRecommendation = () => {
    if (formData.project_type === 'Webapp' || formData.selected_features.includes('Customer portal') || formData.selected_features.includes('Klantportaal')) {
      return {
        name: language === 'en' ? 'Webapp / Custom System' : 'Webapp / Maatwerk Systeem',
        desc: language === 'en' ? 'A fully custom system built for your specific processes.' : 'Een volledig maatwerk systeem gebouwd voor jouw specifieke processen.'
      };
    }
    if (formData.selected_features.length > 5 || formData.page_count === '10+') {
      return {
        name: language === 'en' ? 'Website Plus' : 'Website Plus',
        desc: language === 'en' ? 'An extensive platform with lots of functionality and optimized for growth.' : 'Een uitgebreid platform met veel functionaliteit en geoptimaliseerd voor groei.'
      };
    }
    if (formData.project_type === 'Business website' && formData.page_count === '4-6') {
      return {
        name: language === 'en' ? 'Business Website' : 'Business Website',
        desc: language === 'en' ? 'The perfect balance between professional appearance and findability.' : 'De perfecte balans tussen professionele uitstraling en vindbaarheid.'
      };
    }
    return {
      name: language === 'en' ? 'Starter Website' : 'Starter Website',
      desc: language === 'en' ? 'Quickly online with a modern, professional base.' : 'Snel online met een moderne, professionele basis.'
    };
  };

  const submitForm = async () => {
    setIsSubmitting(true);
    const estimate = calculateEstimate();
    const recommendation = getRecommendation();

    const { error } = await supabase.from('calculator_submissions').insert([{
      project_type: formData.project_type,
      number_of_pages: formData.page_count,
      selected_functionality: formData.selected_features,
      timeline: formData.timeline,
      budget_indication: formData.budget,
      estimated_project_size: `€${estimate.min} - €${estimate.max}`,
      suggested_package: recommendation.name,
      name: formData.name,
      email: formData.email,
      company: formData.company,
      message: formData.message,
      business_type: formData.business_type
    }]);

    if (error) {
      alert(error.message);
    } else {
      setSubmitted(true);
    }
    setIsSubmitting(false);
  };

  if (submitted) {
    const estimate = calculateEstimate();
    const recommendation = getRecommendation();
    return (
      <div className="pt-32 pb-32">
        <section className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-16 rounded-[3rem] border-white/10"
          >
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-10 text-primary">
              <Check className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              {language === 'en' ? 'Request' : 'Aanvraag'} <span className="text-primary italic">{language === 'en' ? 'sent' : 'verzonden'}</span>
            </h1>
            <p className="text-white/60 text-lg mb-12">
              {language === 'en' 
                ? `Thanks ${formData.name}! I have received your details and will get to work on a personal proposal.`
                : `Bedankt ${formData.name}! Ik heb je gegevens ontvangen en ga aan de slag met een persoonlijk voorstel.`}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-12">
              <div className="p-8 rounded-[2rem] bg-white/5 border border-white/5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
                  {language === 'en' ? 'Indication' : 'Indicatie'}
                </div>
                <div className="text-3xl font-display font-bold mb-2">€{estimate.min} - €{estimate.max}</div>
                <p className="text-white/40 text-xs italic">
                  {language === 'en' ? 'Starting price excl. VAT' : 'Vanaf prijs excl. BTW'}
                </p>
              </div>
              <div className="p-8 rounded-[2rem] bg-white/5 border border-white/5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
                  {language === 'en' ? 'Recommendation' : 'Aanbeveling'}
                </div>
                <div className="text-2xl font-bold mb-2">{recommendation.name}</div>
                <p className="text-white/40 text-xs italic">{recommendation.desc}</p>
              </div>
            </div>

            <p className="text-white/30 text-sm mb-12">
              {language === 'en' 
                ? `You will receive a response within 24 hours at`
                : `Je ontvangt binnen 24 uur een reactie op`} <span className="text-white/60">{formData.email}</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/work" className="px-10 py-5 glass border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all">
                {language === 'en' ? 'View portfolio' : 'Portfolio bekijken'}
              </Link>
              <Link to="/" className="px-10 py-5 bg-primary text-white rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/20">
                {language === 'en' ? 'Back to home' : 'Terug naar home'}
              </Link>
            </div>
          </motion.div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-32 relative overflow-hidden">
      <SEO 
        title="Website kosten berekenen"
        description="Bereken snel welk type website of webapp past bij jouw bedrijf. Ontvang een indicatie voor een moderne bedrijfswebsite, CMS, boekingssysteem of dashboard."
      />
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/3" />

      <section className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-8"
            >
              {language === 'en' ? 'What does your' : 'Bereken wat jouw'} <br />
              <span className="text-primary italic">{language === 'en' ? 'website need?' : 'website nodig heeft'}</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto"
            >
              {language === 'en' 
                ? 'Answer a few questions and receive an immediate non-binding price indication for your new platform.'
                : 'Beantwoord een paar vragen en ontvang direct een vrijblijvende prijsindicatie voor jouw nieuwe platform.'}
            </motion.p>
          </div>

          {/* Stepper */}
          <div className="flex justify-between items-center mb-20 relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5 -translate-y-1/2" />
            {steps.map((s) => (
              <div 
                key={s.id}
                className={cn(
                  "relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                  step >= s.id ? "bg-primary text-white scale-110 shadow-lg shadow-primary/20" : "glass text-white/30"
                )}
              >
                <s.icon className="w-5 h-5" />
                <div className={cn(
                  "absolute -bottom-8 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest transition-all",
                  step === s.id ? "text-primary opacity-100" : "text-white/20 opacity-0"
                )}>
                  {s.title}
                </div>
              </div>
            ))}
          </div>

          {/* Form Area */}
          <div className="glass p-12 rounded-[3.5rem] border-white/10 relative">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1" 
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? 'In which industry are you active?' : 'In welke branche ben je actief?'}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {language === 'en' ? 'This helps me recommend the right features.' : 'Dit helpt me de juiste features aan te bevelen.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { en: 'Optician', nl: 'Opticien' },
                      { en: 'Restaurant', nl: 'Restaurant' },
                      { en: 'Salon', nl: 'Salon' },
                      { en: 'Garage / Automotive', nl: 'Garage / Automotive' },
                      { en: 'Local store', nl: 'Lokale winkel' },
                      { en: 'Professional services', nl: 'Dienstverlening' },
                      { en: 'Healthcare', nl: 'Zorg' },
                      { en: 'Other', nl: 'Anders' }
                    ].map((type) => (
                      <button
                        key={type.en}
                        onClick={() => setFormData({ ...formData, business_type: type.en })}
                        className={cn(
                          "px-6 py-4 rounded-2xl glass border-white/5 text-sm font-medium transition-all text-center",
                          formData.business_type === type.en ? "bg-primary text-white border-primary/20 shadow-lg shadow-primary/10" : "hover:bg-white/5"
                        )}
                      >
                        {language === 'en' ? type.en : type.nl}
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
                  className="space-y-10"
                >
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? 'What do you need?' : 'Wat heb je nodig?'}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {language === 'en' ? 'Choose the foundation for your project.' : 'Kies het fundament voor jouw project.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { 
                        id: 'Simple business website', 
                        name: language === 'en' ? 'Basic Business Website' : 'Basis Bedrijfswebsite', 
                        desc: language === 'en' ? 'Focus on presentation and contact.' : 'Focus op presentatie en contact.' 
                      },
                      { 
                        id: 'Interactive website', 
                        name: language === 'en' ? 'Interactive Website' : 'Interactieve Website', 
                        desc: language === 'en' ? 'With CMS, blog and extra features.' : 'Met CMS, blog en extra features.' 
                      },
                      { 
                        id: 'Booking system', 
                        name: language === 'en' ? 'Booking System' : 'Boekingssysteem', 
                        desc: language === 'en' ? 'Appointments, reservations or intakes.' : 'Afspraken, rerserveringen of intakes.' 
                      },
                      { 
                        id: 'Webapp', 
                        name: language === 'en' ? 'Custom Webapp / Portal' : 'Custom Webapp / Portal', 
                        desc: language === 'en' ? 'Digitize processes with your own dashboard.' : 'Processen digitaliseren met eigen dashboard.' 
                      },
                      { 
                        id: 'Automotive inventory system', 
                        name: language === 'en' ? 'Inventory Management (Car/Motor)' : 'Voorraadbeheer (Auto/Motor)', 
                        desc: language === 'en' ? 'Specially for garages and dealers.' : 'Speciaal voor garages en dealers.' 
                      }
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({ ...formData, project_type: type.id })}
                        className={cn(
                          "px-8 py-6 rounded-[2rem] glass border-white/5 text-left transition-all group",
                          formData.project_type === type.id ? "bg-primary text-white border-primary/20 shadow-lg" : "hover:bg-white/5"
                        )}
                      >
                        <div className="font-bold mb-1 group-hover:text-primary transition-colors group-[.bg-primary]:text-white">{type.name}</div>
                        <div className="text-xs opacity-40">{type.desc}</div>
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
                  className="space-y-10"
                >
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? 'Which functionalities do you want?' : 'Welke functionaliteiten wil je?'}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {language === 'en' ? 'Select all that apply.' : 'Selecteer alles wat van toepassing is.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { en: 'Contact form', nl: 'Contactformulier' },
                      { en: 'Blog / Insights', nl: 'Blog / Insights' },
                      { en: 'Portfolio / Case studies', nl: 'Portfolio / Case studies' },
                      { en: 'Booking system', nl: 'Boekingssysteem' },
                      { en: 'Customer portal', nl: 'Klantportaal' },
                      { en: 'Admin Dashboard', nl: 'Admin Dashboard' },
                      { en: 'AI Chatbot', nl: 'AI Chatbot' },
                      { en: 'Media Gallery', nl: 'Media Galerij' },
                      { en: 'Inventory Integration', nl: 'Voorraadkoppeling' },
                      { en: 'Reviews / Google API', nl: 'Reviews / Google API' },
                      { en: 'Multi-language', nl: 'Meertalig' },
                      { en: 'Newsletter signup', nl: 'Nieuwsbrief inschrijving' }
                    ].map((feat) => (
                      <button
                        key={feat.en}
                        onClick={() => {
                          const val = language === 'en' ? feat.en : feat.nl;
                          const exists = formData.selected_features.includes(val);
                          setFormData({
                            ...formData,
                            selected_features: exists 
                              ? formData.selected_features.filter(f => f !== val)
                              : [...formData.selected_features, val]
                          });
                        }}
                        className={cn(
                          "px-4 py-4 rounded-2xl glass border-white/5 text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-3",
                          formData.selected_features.includes(language === 'en' ? feat.en : feat.nl) ? "bg-primary text-white border-primary/20" : "hover:bg-white/5"
                        )}
                      >
                        <div className={cn(
                          "w-4 h-4 rounded border flex items-center justify-center transition-colors",
                          formData.selected_features.includes(language === 'en' ? feat.en : feat.nl) ? "bg-white border-white" : "border-white/10"
                        )}>
                          {formData.selected_features.includes(language === 'en' ? feat.en : feat.nl) && <Check className="w-3 h-3 text-primary" />}
                        </div>
                        {language === 'en' ? feat.en : feat.nl}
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
                  className="space-y-10"
                >
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? 'How large is the project?' : 'Hoe groot wordt het project?'}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {language === 'en' ? 'Estimate of the number of pages.' : 'Schatting van het aantal pagina\'s.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    {['1-3', '4-6', '7-10', '10+'].map((count) => (
                      <button
                        key={count}
                        onClick={() => setFormData({ ...formData, page_count: count })}
                        className={cn(
                          "px-10 py-10 rounded-[2.5rem] glass border-white/5 text-2xl font-display font-bold transition-all",
                          formData.page_count === count ? "bg-primary text-white" : "hover:bg-white/5"
                        )}
                      >
                        {count} <span className="text-xs font-sans opacity-40 block mt-2">
                          {language === 'en' ? 'Pages' : 'Pagina\'s'}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div 
                  key="step5" 
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? 'When do you want to go live?' : 'Wanneer wil je live?'}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {language === 'en' ? 'I plan my projects carefully.' : 'Ik plan mijn projecten zorgvuldig in.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { en: 'As soon as possible', nl: 'Zo snel mogelijk' },
                      { en: 'Within 4 weeks', nl: 'Binnen 4 weken' },
                      { en: '1-2 months', nl: '1-2 maanden' },
                      { en: 'No rush', nl: 'Geen haast' }
                    ].map((time) => (
                      <button
                        key={time.en}
                        onClick={() => setFormData({ ...formData, timeline: time.en })}
                        className={cn(
                          "px-8 py-6 rounded-2xl glass border-white/5 text-sm font-bold transition-all",
                          formData.timeline === time.en ? "bg-primary text-white" : "hover:bg-white/5"
                        )}
                      >
                        {language === 'en' ? time.en : time.nl}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div 
                  key="step6" 
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? 'What is your estimated budget?' : 'Wat is je geschatte budget?'}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {language === 'en' ? 'This helps to find the right solution within your reach.' : 'Dit helpt om de juiste oplossing binnen jouw bereik te vinden.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { en: 'Under €750', nl: 'Onder €750' },
                      { en: '€750 - €1,500', nl: '€750 - €1.500' },
                      { en: '€1,500 - €3,000', nl: '€1.500 - €3.000' },
                      { en: '€3,000+', nl: '€3.000+' }
                    ].map((range) => (
                      <button
                        key={range.en}
                        onClick={() => setFormData({ ...formData, budget: range.en })}
                        className={cn(
                          "px-8 py-6 rounded-2xl glass border-white/5 text-sm font-bold transition-all",
                          formData.budget === range.en ? "bg-primary text-white" : "hover:bg-white/5"
                        )}
                      >
                        {language === 'en' ? range.en : range.nl}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 7 && (
                <motion.div 
                  key="step7" 
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? 'Almost ready!' : 'Bijna klaar!'}
                    </h2>
                    <p className="text-white/40 text-sm">
                      {language === 'en' ? 'Enter your details to complete the request.' : 'Vul je gegevens in om de aanvraag te voltooien.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        {language === 'en' ? 'Name' : 'Naam'}
                      </label>
                      <input 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-8 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
                        placeholder={language === 'en' ? 'Name' : 'Naam'}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Email</label>
                      <input 
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-8 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
                        placeholder={language === 'en' ? 'company@email.com' : 'bedrijf@email.nl'}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        {language === 'en' ? 'Company Name' : 'Bedrijfsnaam'}
                      </label>
                      <input 
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-8 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
                        placeholder={language === 'en' ? 'Business Name' : 'Naam onderneming'}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        {language === 'en' ? 'Additional notes' : 'Aanvullende opmerkingen'}
                      </label>
                      <input 
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-8 py-4 rounded-2xl glass border-white/5 focus:border-primary/50 outline-none text-sm"
                        placeholder={language === 'en' ? 'E.g. current website or specific wishes' : 'E.g. huidige website of specifieke wensen'}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-16 flex justify-between items-center bg-white/[0.02] -mx-12 -mb-12 p-12 rounded-b-[3.5rem] border-t border-white/5">
              <button 
                onClick={handleBack}
                disabled={step === 1}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white disabled:opacity-0 transition-all"
              >
                <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'Previous' : 'Vorige'}
              </button>
              
              {step < 7 ? (
                <button 
                  onClick={handleNext}
                  disabled={
                    (step === 1 && !formData.business_type) ||
                    (step === 2 && !formData.project_type) ||
                    (step === 4 && !formData.page_count) ||
                    (step === 5 && !formData.timeline) ||
                    (step === 6 && !formData.budget)
                  }
                  className="px-12 py-5 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
                >
                  {language === 'en' ? 'Next' : 'Volgende'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button 
                  onClick={submitForm}
                  disabled={isSubmitting || !formData.name || !formData.email}
                  className="px-12 py-5 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-50"
                >
                  {isSubmitting ? (language === 'en' ? 'Sending...' : 'Verzenden...') : (language === 'en' ? 'Send calculation' : 'Berekening versturen')}
                  <Check className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
