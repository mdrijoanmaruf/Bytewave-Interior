import Hero from "@/Components/Home/Hero";
import Collections from "@/Components/Home/Collections";
import ProductGrid from "@/Components/Home/ProductGrid";
import WhyChooseUs from "@/Components/Home/WhyChooseUs";
import Testimonials from "@/Components/Home/Testimonials";
import DiscountBanner from "@/Components/Home/DiscountBanner";
import FeaturedTabs from "@/Components/Home/FeaturedTabs";

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <ProductGrid />
      <WhyChooseUs />
      <Testimonials />
      <DiscountBanner />
      <FeaturedTabs />
    </>
  );
}
