import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { PricingSection } from "@/components/PricingSection";
import { AboutUsSection } from "@/components/AboutUsSection";
import { ContactUsSection } from "@/components/ContactUsSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <PricingSection />
        <AboutUsSection />
        <ContactUsSection />
      </main>
      <Footer />
    </div>
  );
}
