import { HeroSection } from "@/components/home/HeroSection";
import { PopularCategories } from "@/components/home/PopularCategories";
import { TodaysFeaturedPicks } from "@/components/home/TodaysFeaturedPicks";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { FinalBasketBanner } from "@/components/home/FinalBasketBanner";
import { MoreToEnjoySection } from "@/components/home/MoreToEnjoySection";
import { ShopByMoment } from "@/components/home/ShopByMoment";
import { HowOrderingWorks } from "@/components/home/HowOrderingWorks";
import { AboutAndSupport } from "@/components/home/AboutAndSupport";

export default function HomePage() {
  return (
    <div className="home-surface relative isolate overflow-hidden bg-[#fffdfb]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_8%,rgba(255,225,230,.48),transparent_34%),radial-gradient(ellipse_at_92%_40%,rgba(255,239,224,.35),transparent_31%),linear-gradient(180deg,#fffdfb_0%,#fffaf8_48%,#fffdfb_100%)]" />
      <HeroSection />
      <PopularCategories />
      <TodaysFeaturedPicks />
      <ShopByMoment />
      <MoreToEnjoySection />
      <BestSellersSection />
      <HowOrderingWorks />
      <AboutAndSupport />
      <FinalBasketBanner />
    </div>
  );
}
