import { Footer, TrustBar } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { CityGatherings } from "@/components/sections/CityGatherings";
import { CreditsBento } from "@/components/sections/CreditsBento";
import { EnrollBand } from "@/components/sections/EnrollBand";
import { Hero } from "@/components/sections/Hero";
import { OfferSection } from "@/components/sections/OfferSection";
import { PartnershipIntro } from "@/components/sections/PartnershipIntro";
import { PeopleRibbon } from "@/components/sections/PeopleRibbon";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { TalentSpotlight } from "@/components/sections/TalentSpotlight";
import { TierScroll } from "@/components/sections/TierScroll";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PeopleRibbon />
        <TrustBar />
        <PartnershipIntro />
        <OfferSection />
        <ProcessTimeline />
        <ProofStrip />
        <TalentSpotlight />
        <CreditsBento />
        <TierScroll />
        <CityGatherings />
        <EnrollBand />
      </main>
      <Footer />
    </>
  );
}
