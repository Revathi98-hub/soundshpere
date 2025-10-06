import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import headphones from "@/assets/headphones.jpg";
import speaker from "@/assets/speaker.jpg";
import soundbar from "@/assets/soundbar.jpg";
import earbuds from "@/assets/earbuds.jpg";

const deals = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    image: headphones,
    originalPrice: "₹12,999",
    discountedPrice: "₹5,199",
    discount: "60% OFF",
  },
  {
    id: 2,
    name: "Bluetooth Smart Speaker",
    image: speaker,
    originalPrice: "₹8,999",
    discountedPrice: "₹4,499",
    discount: "50% OFF",
  },
  {
    id: 3,
    name: "Cinema Soundbar Pro",
    image: soundbar,
    originalPrice: "₹24,999",
    discountedPrice: "₹14,999",
    discount: "40% OFF",
  },
  {
    id: 4,
    name: "True Wireless Earbuds",
    image: earbuds,
    originalPrice: "₹6,999",
    discountedPrice: "₹2,799",
    discount: "60% OFF",
  },
];

const FeaturedDeals = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-primary/50">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Featured Deals
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Grab these limited-time offers before they're gone!
          </p>
        </div>

        <div className="overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex gap-6 min-w-min px-4">
            {deals.map((deal, index) => (
              <Card
                key={deal.id}
                className="flex-shrink-0 w-80 bg-card border-border hover:border-secondary transition-all duration-300 overflow-hidden group hover:scale-105 hover:shadow-glow-gold animate-slide-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-white px-4 py-2 rounded-full font-bold text-sm shadow-glow-red">
                    {deal.discount}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-secondary transition-colors">
                    {deal.name}
                  </h3>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-secondary">
                      {deal.discountedPrice}
                    </span>
                    <span className="text-muted-foreground line-through">
                      {deal.originalPrice}
                    </span>
                  </div>
                  <Button className="w-full bg-gradient-gold text-primary hover:scale-105 transition-transform font-bold">
                    Buy Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDeals;
