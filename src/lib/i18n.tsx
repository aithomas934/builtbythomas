import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'nl';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.industries': 'Industries',
    'nav.process': 'Process',
    'nav.about': 'About',
    'nav.pricing': 'Pricing',
    'nav.insights': 'Insights',
    'nav.calculator': 'Calculator',
    'nav.contact': 'Start a project',

    // Hero
    'hero.badge': 'Available for new projects',
    'hero.title': 'Modern websites and',
    'hero.title.accent': 'smart webapps',
    'hero.title.suffix': 'for local businesses.',
    'hero.subtitle': 'From opticians and salons to car dealers and garages—I build modern websites and practical webapps that help businesses work smarter online.',
    'hero.cta.start': 'Start a project',
    'hero.cta.work': 'View work',
    'hero.stats.label': 'Weekly Performance',

    // Work Section
    'work.badge': 'Portfolio',
    'work.title': 'Recent',
    'work.title.accent': 'Projects',
    'work.subtitle': 'A selection of high-performance websites and custom applications built for local industry leaders.',
    'work.view_all': 'View all projects',
    'work.view_project': 'View project',

    // Discovery Booking
    'booking.title': 'Schedule a free',
    'booking.title.accent': 'introduction',
    'booking.subtitle': "Let's look at what a modern platform can do for your business in 15 minutes. No obligations, just a good conversation.",
    'booking.duration': '15 Minutes',
    'booking.platform': 'Google Meet',
    'booking.type': 'No obligation',
    'booking.cta': 'Schedule call',
    'booking.status': 'Usually space within 48 hours',
    'booking.modal.title': 'Schedule your',
    'booking.modal.title.accent': 'call',
    'booking.modal.subtitle': 'Enter your details and I will send you a link to choose a time.',
    'booking.form.name': 'Full Name',
    'booking.form.name.placeholder': 'Your Name',
    'booking.form.email': 'Business Email',
    'booking.form.email.placeholder': 'company@email.com',
    'booking.form.company': 'Company Name',
    'booking.form.company.placeholder': 'Business Name',
    'booking.form.message': 'What would you like to discuss? (Optional)',
    'booking.form.message.placeholder': 'E.g. a specific industry or project type.',
    'booking.form.submit': 'Send request',
    'booking.form.sending': 'Sending...',
    'booking.success.title': 'Request received!',
    'booking.success.subtitle': 'I will contact you within 24 hours to finalize the introduction.',
    'booking.feature.coffee': 'Virtual Coffee',
    'booking.feature.focus': '15 Minutes Focus',

    // Services
    'services.title': 'What I',
    'services.title.accent': 'build',
    'services.subtitle': 'I specialize in bridging the gap between high-end design and custom functionality. No generic templates—just solutions tailored to your brand.',

    // Industry Examples
    'industries.title': 'Examples by',
    'industries.title.accent': 'industry',
    'industries.subtitle': 'Concept examples of how builtbythomas.nl can help specific business types work smarter online.',

    // Pricing
    'pricing.title': 'Packages',
    'pricing.subtitle': 'Straightforward pricing starting points. Every project is unique and tailored to your specific technical needs.',
    'pricing.popular': 'Most Popular',
    'pricing.disclaimer': 'Every project is different. Prices are starting points and depend on technical requirements. All projects include high-end design and performance optimization.',

    // Blog Preview
    'blog_preview.badge': 'Expertise & Insights',
    'blog_preview.title': 'Articles that help your business grow',
    'blog_preview.title.accent': 'online',
    'blog_preview.all': 'View all articles',
    'blog_preview.read': 'Read article',

    // Newsletter
    'newsletter.title': 'Monthly',
    'newsletter.title.accent': 'Insights',
    'newsletter.subtitle': 'Tips on web technology, conversion, and digital growth for entrepreneurs. Max once a month.',
    'newsletter.placeholder': 'Your business email',
    'newsletter.cta': 'Join the list',
    'newsletter.cta.loading': 'Joining...',
    'newsletter.privacy': 'I respect your privacy. No spam, ever.',
    'newsletter.success': 'Welcome to the list!',
    'newsletter.error': 'Something went wrong. Please try again.',

    // FAQ
    'faq.title': 'Common',
    'faq.title.accent': 'Questions',
    'faq.subtitle': 'Everything you need to know about starting a project and the development process.',

    // Contact
    'contact.title': 'Ready to',
    'contact.title.accent': 'start?',
    'contact.subtitle': "Have a project in mind or want to know more? I'm curious about your story and how I can help.",
    'contact.form.name': 'Your Name',
    'contact.form.email': 'Email Address',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Your Message',
    'contact.form.submit': 'Send message',
    'contact.form.sending': 'Sending...',
    'contact.info.title': 'Contact details',
    'contact.info.email': 'Email me',
    'contact.info.social': 'Follow me',

    // Footer
    'footer.description': 'High-end web development and design for brands that refuse to settle for templates. Creating modern, interactive, and secure digital experiences.',
    'footer.services': 'Services',
    'footer.expertise': 'Expertise',
    'footer.company': 'Company',
    'footer.rights': 'All rights reserved.',
    'footer.built_with': 'Built with care by Thomas.',
    'footer.projects': 'Our Projects',
    'footer.industries': 'Industries',
    'footer.insights': 'Insights / Blog',
    'footer.calculator': 'Project Calculator',
    'footer.pricing': 'Pricing',
    'footer.process': 'Process',
    'footer.about': 'About me',
    'footer.contact': 'Contact',
    'footer.login': 'Client Login',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',

    // Services footer links
    'footer.service.business': 'Business Websites',
    'footer.service.interactive': 'Interactive Websites',
    'footer.service.booking': 'Booking Systems',
    'footer.service.webapps': 'Webapps & Portals',
    'footer.service.automotive': 'Automotive Systems',
    'footer.service.redesign': 'Website Redesigns',
  },
  nl: {
    // Navigation
    'nav.work': 'Portfolio',
    'nav.services': 'Diensten',
    'nav.industries': 'Branches',
    'nav.process': 'Proces',
    'nav.about': 'Over mij',
    'nav.pricing': 'Tarieven',
    'nav.insights': 'Insights',
    'nav.calculator': 'Calculator',
    'nav.contact': 'Project starten',

    // Hero
    'hero.badge': 'Beschikbaar voor nieuwe projecten',
    'hero.title': 'Moderne websites en',
    'hero.title.accent': 'slimme webapps',
    'hero.title.suffix': 'voor lokale bedrijven.',
    'hero.subtitle': 'Van opticiens en kapsalons tot autodealers en garages—ik bouw moderne websites en praktische applicaties die bedrijven helpen slimmer te werken.',
    'hero.cta.start': 'Project starten',
    'hero.cta.work': 'Bekijk werk',
    'hero.stats.label': 'Wekelijkse Prestaties',

    // Work Section
    'work.badge': 'Portfolio',
    'work.title': 'Werk dat laat zien wat',
    'work.title.accent': 'mogelijk is',
    'work.subtitle': 'Een selectie van high-performance websites en maatwerk applicaties gebouwd voor lokale industrieleiders.',
    'work.view_all': 'Bekijk alle projecten',
    'work.view_project': 'Bekijk project',

    // Discovery Booking
    'booking.title': 'Plan een gratis',
    'booking.title.accent': 'kennismaking',
    'booking.subtitle': 'Laten we in 15 minuten kijken wat een modern platform voor jouw bedrijf kan betekenen. Geen verplichtingen, gewoon een goed gesprek.',
    'booking.duration': '15 Minuten',
    'booking.platform': 'Google Meet',
    'booking.type': 'Vrijblijvend',
    'booking.cta': 'Inplannen',
    'booking.status': 'Meestal binnen 48 uur plek',
    'booking.modal.title': 'Plan je',
    'booking.modal.title.accent': 'call',
    'booking.modal.subtitle': 'Vul je gegevens in en ik stuur je een link om een tijdstip te kiezen.',
    'booking.form.name': 'Volledige Naam',
    'booking.form.name.placeholder': 'Naam',
    'booking.form.email': 'Zakelijk E-mailadres',
    'booking.form.email.placeholder': 'bedrijf@email.nl',
    'booking.form.company': 'Bedrijfsnaam',
    'booking.form.company.placeholder': 'Naam onderneming',
    'booking.form.message': 'Wat wil je bespreken? (Optioneel)',
    'booking.form.message.placeholder': 'E.g. een specifieke branch of project type.',
    'booking.form.submit': 'Verstuur aanvraag',
    'booking.form.sending': 'Verzenden...',
    'booking.success.title': 'Verzoek ontvangen!',
    'booking.success.subtitle': 'Ik neem binnen 24 uur contact met je op om de kennismaking definitief in te plannen.',
    'booking.feature.coffee': 'Virtuele Koffie',
    'booking.feature.focus': '15 Minuten Focus',

    // Services
    'services.title': 'Websites en webapps die passen bij jouw',
    'services.title.accent': 'bedrijf',
    'services.subtitle': 'Ik specialiseer me in het overbruggen van de kloof tussen high-end design en maatwerk functionaliteit. Geen standaard templates—alleen oplossingen op maat voor jouw merk.',

    // Industry Examples
    'industries.title': 'Digitale oplossingen per',
    'industries.title.accent': 'branch',
    'industries.subtitle': 'Concept-voorbeelden van hoe builtbythomas.nl specifieke bedrijfstypen kan helpen slimmer online te werken.',

    // Pricing
    'pricing.title': 'Pakketten',
    'pricing.subtitle': 'Duidelijke startpunten voor tarieven. Elk project is uniek en wordt afgestemd op jouw specifieke technische behoeften.',
    'pricing.popular': 'Meest Gekozen',
    'pricing.disclaimer': 'Elk project is anders. Prijzen zijn startpunten en afhankelijk van technische eisen. Alle projecten omvatten high-end design en performance optimalisatie.',

    // Blog Preview
    'blog_preview.badge': 'Expertise & Insights',
    'blog_preview.title': 'Artikelen die jouw bedrijf helpen groeien',
    'blog_preview.title.accent': 'online',
    'blog_preview.all': 'Bekijk alle artikelen',
    'blog_preview.read': 'Lees artikel',

    // Newsletter
    'newsletter.title': 'Maandelijkse',
    'newsletter.title.accent': 'Insights',
    'newsletter.subtitle': 'Tips over webtechnologie, conversie en digitale groei voor ondernemers. Maximaal één keer per maand.',
    'newsletter.placeholder': 'Je zakelijke e-mailadres',
    'newsletter.cta': 'Aanmelden',
    'newsletter.cta.loading': 'Aanmelden...',
    'newsletter.privacy': 'Ik respecteer je privacy. Geen spam, nooit.',
    'newsletter.success': 'Welkom op de lijst!',
    'newsletter.error': 'Er ging iets mis. Probeer het opnieuw.',

    // FAQ
    'faq.title': 'Veelgestelde',
    'faq.title.accent': 'Vragen',
    'faq.subtitle': 'Alles wat je moet weten over het starten van een project en het ontwikkelproces.',

    // Contact
    'contact.title': 'Laten we jouw website',
    'contact.title.accent': 'bespreken',
    'contact.subtitle': 'Heb je een project in gedachten of wil je meer weten? Ik ben benieuwd naar jouw verhaal en hoe ik kan helpen.',
    'contact.form.name': 'Jouw Naam',
    'contact.form.email': 'E-mailadres',
    'contact.form.subject': 'Onderwerp',
    'contact.form.message': 'Jouw Bericht',
    'contact.form.submit': 'Bericht versturen',
    'contact.form.sending': 'Verzenden...',
    'contact.info.title': 'Contactgegevens',
    'contact.info.email': 'Stuur een e-mail',
    'contact.info.social': 'Volg mij',

    // Footer
    'footer.description': 'High-end web development en design voor merken die geen genoegen nemen met templates. Ik creëer moderne, interactieve en veilige digitale ervaringen.',
    'footer.services': 'Diensten',
    'footer.expertise': 'Expertise',
    'footer.company': 'Bedrijf',
    'footer.rights': 'Alle rechten voorbehouden.',
    'footer.built_with': 'Met zorg gebouwd door Thomas.',
    'footer.projects': 'Onze Projecten',
    'footer.industries': 'Branches',
    'footer.insights': 'Insights / Blog',
    'footer.calculator': 'Project Calculator',
    'footer.pricing': 'Tarieven',
    'footer.process': 'Proces',
    'footer.about': 'Over mij',
    'footer.contact': 'Contact',
    'footer.login': 'Client Login',
    'footer.privacy': 'Privacy Beleid',
    'footer.terms': 'Algemene Voorwaarden',

    // Services footer links
    'footer.service.business': 'Bedrijfswebsites',
    'footer.service.interactive': 'Interactieve Websites',
    'footer.service.booking': 'Boekingssystemen',
    'footer.service.webapps': 'Webapps & Portals',
    'footer.service.automotive': 'Automotive Systemen',
    'footer.service.redesign': 'Website Redesigns',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    if (saved === 'en' || saved === 'nl') return saved;
    return 'en'; // Default to English
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string) => {
    const translation = translations[language][key];
    if (translation) return translation;
    
    // Fallback to English if NL is missing keys
    if (language !== 'en') {
      return translations['en'][key] || key;
    }
    
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

