import { HeroSection } from "@/components/home/HeroSection";
import { PopularCategories } from "@/components/home/PopularCategories";
import { TodaysFeaturedPicks } from "@/components/home/TodaysFeaturedPicks";
import { PromoShowcaseSection } from "@/components/home/PromoShowcaseSection";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { MostSellingSection } from "@/components/home/MostSellingSection";
import { FinalBasketBanner } from "@/components/home/FinalBasketBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularCategories />
      <TodaysFeaturedPicks />
      <PromoShowcaseSection />
      <BestSellersSection />
      <MostSellingSection />
      <FinalBasketBanner />
    </>
  );
}
