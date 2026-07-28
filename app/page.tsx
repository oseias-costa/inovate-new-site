import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import ValueProp from "@/components/ValueProp";
import Pain from "@/components/Pain";
import Solution from "@/components/Solution";
import Benefits from "@/components/Benefits";
import SocialProof from "@/components/SocialProof";
import Offer from "@/components/Offer";
import Objections from "@/components/Objections";
import GuaranteeUrgency from "@/components/GuaranteeUrgency";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import ResiduoCertoCta from "@/components/ResiduoCertoCta";
import Footer from "@/components/Footer";
import FloatingCta from "@/components/FloatingCta";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <StatsBar />
      <ValueProp />
      <Pain />
      <Solution />
      <Benefits />
      <SocialProof />
      <Offer />
      <Objections />
      <GuaranteeUrgency />
      <FinalCta />
      <Faq />
      <ResiduoCertoCta />
      <Footer />
      <FloatingCta />
    </main>
  );
}
