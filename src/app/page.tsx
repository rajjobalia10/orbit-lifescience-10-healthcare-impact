import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BentoSection from "@/components/BentoSection";
import SessionsBanner from "@/components/SessionsBanner";
import GlobalScaleSection from "@/components/GlobalScaleSection";
import BusinessSizesSection from "@/components/BusinessSizesSection";
import DeveloperDarkSection from "@/components/DeveloperDarkSection";
import WhatsHappeningSection from "@/components/WhatsHappeningSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#061b31]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BentoSection />
        <SessionsBanner />
        <GlobalScaleSection />
        <BusinessSizesSection />
        <DeveloperDarkSection />
        <WhatsHappeningSection />
      </main>
      <Footer />
    </div>
  );
}
