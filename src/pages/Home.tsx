import { Hero } from '../components/sections/Hero';
import { TrustStrip } from '../components/sections/TrustStrip';
import { Work } from '../components/sections/Work';
import { Services } from '../components/sections/Services';
import { WhoIBuildFor } from '../components/sections/WhoIBuildFor';
import { WebsiteVsWebapp } from '../components/sections/WebsiteVsWebapp';
import { IndustryExamples } from '../components/sections/IndustryExamples';
import { Pricing } from '../components/sections/Pricing';
import { WebsiteScan } from '../components/sections/WebsiteScan';
import { ProjectCalculator } from '../components/sections/ProjectCalculator';
import { Process } from '../components/sections/Process';
import { Security } from '../components/sections/Security';
import { About } from '../components/sections/About';
import { FinalCTA } from '../components/sections/FinalCTA';
import { Contact } from '../components/sections/Contact';
import { Testimonials } from '../components/sections/Testimonials';
import { FAQ } from '../components/sections/FAQ';

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Work />
      <Testimonials />
      <Services />
      <WhoIBuildFor />
      <WebsiteVsWebapp />
      <IndustryExamples />
      <Pricing />
      <WebsiteScan />
      <ProjectCalculator />
      <Process />
      <Security />
      <About />
      <FAQ />
      <FinalCTA />
      <Contact />
    </>
  );
}
