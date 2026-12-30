import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import ProgramsSection from "@/components/landing/ProgramsSection";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Testimonials from "@/components/landing/Testimonials";
import FooterCTA from "@/components/landing/FooterCTA";
import FloatingBackground from "@/components/landing/FloatingBackground";
import KitSection from "@/components/landing/KitSection";
import MentorsSection from "@/components/landing/MentorsSection";
import FaqSection from "@/components/landing/FaqSection";
import CTABanner from "@/components/landing/CTABanner";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Header />
        <HeroSection />
        <ProgramsSection />
        <KitSection />
        <HowItWorks />
        <MentorsSection />
        <WhyChooseUs />
        <Testimonials />
        <FaqSection />
        <CTABanner />
        <FooterCTA />
      </div>
    </div>
  );
}