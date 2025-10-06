import { Card } from "@/components/ui/card";
import { Sparkles, Zap, Clock } from "lucide-react";

const offers = [
  {
    id: 1,
    title: "Big Festive Audio Sale",
    description: "Premium headphones at unbeatable prices",
    icon: Sparkles,
    gradient: "from-secondary/20 to-accent/20",
  },
  {
    id: 2,
    title: "Mega Bass Offers",
    description: "Speakers & soundbars up to 50% OFF",
    icon: Zap,
    gradient: "from-accent/20 to-secondary/20",
  },
  {
    id: 3,
    title: "Limited Time Sound Deals",
    description: "Exclusive earbuds & wireless deals",
    icon: Clock,
    gradient: "from-secondary/20 to-primary/20",
  },
];

const FestiveOffers = () => {
  return (
    <section className="py-20 px-4 bg-primary/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <Card
                key={offer.id}
                className={`relative overflow-hidden bg-gradient-to-br ${offer.gradient} border-2 border-secondary/30 hover:border-secondary hover:scale-105 transition-all duration-300 cursor-pointer group animate-fade-in`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                
                <div className="relative p-8">
                  <div className="mb-4">
                    <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center shadow-glow-gold group-hover:rotate-12 transition-transform">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-secondary transition-colors">
                    {offer.title}
                  </h3>
                  
                  <p className="text-muted-foreground">
                    {offer.description}
                  </p>
                  
                  <div className="mt-6 flex items-center gap-2 text-secondary font-semibold group-hover:gap-4 transition-all">
                    <span>Explore</span>
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FestiveOffers;
