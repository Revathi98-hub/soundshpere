import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-primary/80 to-primary/60" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      {/* Festive Banner - Positioned at Top */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-6 pb-4">
        <div className="flex items-center justify-center gap-3 animate-scale-in">
          <Sparkles className="w-6 h-6 text-secondary animate-glow-pulse" />
          <span className="text-secondary text-lg md:text-xl font-semibold tracking-wider uppercase">
            Festive Sound Sale
          </span>
        </div>
      </div>

      {/* Main Content - Centered */}
      <div className="relative z-10 container mx-auto px-4 text-center flex-1 flex flex-col justify-center animate-fade-in-up">

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-8 leading-relaxed mt-4">
          <span className="bg-gradient-to-r from-foreground via-secondary to-accent bg-clip-text text-transparent">
            Up to 60% OFF
          </span>
          <br />
          <span className="text-foreground">on Premium Audio Gear!</span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-200 mb-12 max-w-2xl mx-auto leading-loose px-4">
          Bring home the beats this festive season with exclusive deals on headphones, speakers, and more.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            size="lg"
            className="bg-gradient-gold text-primary hover:scale-105 hover:shadow-glow-gold transition-all duration-300 text-lg px-10 py-6 font-bold shadow-lg w-full sm:w-auto"
          >
            Shop Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-secondary text-secondary bg-transparent hover:bg-secondary hover:text-primary hover:scale-105 transition-all duration-300 text-lg px-10 py-6 font-bold shadow-lg w-full sm:w-auto"
          >
            Explore Deals
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto text-center">
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">500+</div>
            <div className="text-foreground text-lg">Products</div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">60%</div>
            <div className="text-foreground text-lg">Max Discount</div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">50K+</div>
            <div className="text-foreground text-lg">Happy Customers</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
