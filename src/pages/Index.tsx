import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedDeals from "@/components/FeaturedDeals";
import FestiveOffers from "@/components/FestiveOffers";
import BestSellers from "@/components/BestSellers";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedDeals />
        <FestiveOffers />
        <BestSellers />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
