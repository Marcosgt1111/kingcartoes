import HeroSection from "@/components/HeroSection";
import { CardBanner, DuoBanner, StreetBanner } from "@/components/Banners";
import ShowcaseSection from "@/components/ShowcaseSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProductsSection from "@/components/ProductsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import RegionSection from "@/components/RegionSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import OrderSection from "@/components/OrderSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ShowcaseSection />
      <PortfolioSection />
      <CardBanner />
      <ProductsSection />
      <HowItWorksSection />
      <DuoBanner />
      <CapabilitiesSection />
      <StreetBanner />
      <RegionSection />
      <TestimonialsSection />
      <OrderSection />
      <CTASection />
    </>
  );
}
