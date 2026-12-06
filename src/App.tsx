import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useLenisScroll } from './hooks/useLenisScroll';
import { Header } from './components/navigation/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { BlueprintRevealSection } from './components/sections/BlueprintRevealSection';
import { CompanyIntroSection } from './components/sections/CompanyIntroSection';
import { IndustriesSection } from './components/sections/IndustriesSection';
import { ProductShowcaseSection } from './components/sections/ProductShowcaseSection';
import { MaterialsSection } from './components/sections/MaterialsSection';
import { FacilitySection } from './components/sections/FacilitySection';
import { ApproachSection } from './components/sections/ApproachSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  const reducedMotion = usePrefersReducedMotion();
  useLenisScroll(reducedMotion);

  return (
    <div className="min-h-screen bg-graphite text-offwhite">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-precision focus:bg-graphite focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-offwhite"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <BlueprintRevealSection />
        <CompanyIntroSection />
        <IndustriesSection />
        <ProductShowcaseSection />
        <MaterialsSection />
        <FacilitySection />
        <ApproachSection />
        <LeadershipSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
