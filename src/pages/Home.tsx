import { SEO } from '../components/SEO';
import { Hero } from '../components/sections/Hero';
import { TrustStrip } from '../components/sections/TrustStrip';
import { Work } from '../components/sections/Work';
import { Services } from '../components/sections/Services';
import { WhoIBuildFor } from '../components/sections/WhoIBuildFor';
import { IndustryExamples } from '../components/sections/IndustryExamples';
import { Pricing } from '../components/sections/Pricing';
import { WebsiteScan } from '../components/sections/WebsiteScan';
import { ProjectCalculator } from '../components/sections/ProjectCalculator';
import { TechStack } from '../components/sections/TechStack';
import { BlogPreview } from '../components/sections/BlogPreview';
import { DiscoveryBooking } from '../components/sections/DiscoveryBooking';
import { Newsletter } from '../components/sections/Newsletter';
import { Testimonials } from '../components/sections/Testimonials';
import { FAQ } from '../components/sections/FAQ';
import { Contact } from '../components/sections/Contact';

export function Home() {
  return (
    <>
      <SEO 
        title="Moderne websites en webapps voor lokale bedrijven"
        description="Laat een moderne, snelle en conversiegerichte website of webapp maken voor jouw bedrijf. builtbythomas.nl bouwt websites voor opticiens, restaurants, salons, garages, autodealers en lokale ondernemers."
      />
      <Hero />
      <TrustStrip />
      <Work />
      <DiscoveryBooking />
      <Services />
      <TechStack />
      <WhoIBuildFor />
      <IndustryExamples />
      <Pricing />
      <WebsiteScan />
      <BlogPreview />
      <Testimonials />
      <ProjectCalculator />
      <Newsletter />
      <FAQ />
      <Contact />
    </>
  );
}
