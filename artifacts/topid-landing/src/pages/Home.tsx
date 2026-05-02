import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import SocialProof from "@/components/landing/SocialProof";
import PainPoints from "@/components/landing/PainPoints";
import Features from "@/components/landing/Features";
import FeatureHighlights from "@/components/landing/FeatureHighlights";
import HowItWorks from "@/components/landing/HowItWorks";
import Stats from "@/components/landing/Stats";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import PaymentSection from "@/components/landing/PaymentSection";
import ComingSoon from "@/components/landing/ComingSoon";
import StickyCall from "@/components/landing/StickyCall";
import ZaloHomeworkSection from "@/components/landing/ZaloHomeworkSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopBar />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <PaymentSection />
        <SocialProof />
        <PainPoints />
        <Features />
        <FeatureHighlights />
        <ZaloHomeworkSection />
        <HowItWorks />
        <Stats />
        <FinalCTA />
        <Testimonials />
        <FAQ />
        <ComingSoon />
      </main>
      <Footer />
      <StickyCall />
    </div>
  );
}
