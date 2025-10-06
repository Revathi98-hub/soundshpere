import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import headphones from "@/assets/headphones.jpg";
import speaker from "@/assets/speaker.jpg";
import soundbar from "@/assets/soundbar.jpg";
import earbuds from "@/assets/earbuds.jpg";

type Category = "All" | "Headphones" | "Speakers" | "Soundbars" | "Earphones";

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
  originalPrice: string;
  discount: string;
  category: Category;
  rating: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "AirWave Pro Max",
    description: "Premium noise-cancelling wireless headphones",
    image: headphones,
    price: "₹5,199",
    originalPrice: "₹12,999",
    discount: "60% OFF",
    category: "Headphones",
    rating: 4.8,
  },
  {
    id: 2,
    name: "BoomBox Elite",
    description: "360° surround sound bluetooth speaker",
    image: speaker,
    price: "₹4,499",
    originalPrice: "₹8,999",
    discount: "50% OFF",
    category: "Speakers",
    rating: 4.6,
  },
  {
    id: 3,
    name: "CineSound Bar Pro",
    description: "Dolby Atmos soundbar with subwoofer",
    image: soundbar,
    price: "₹14,999",
    originalPrice: "₹24,999",
    discount: "40% OFF",
    category: "Soundbars",
    rating: 4.9,
  },
  {
    id: 4,
    name: "TrueSound Buds X",
    description: "True wireless earbuds with active noise cancellation",
    image: earbuds,
    price: "₹2,799",
    originalPrice: "₹6,999",
    discount: "60% OFF",
    category: "Earphones",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Studio Sound Headset",
    description: "Professional studio-grade headphones",
    image: headphones,
    price: "₹6,999",
    originalPrice: "₹14,999",
    discount: "53% OFF",
    category: "Headphones",
    rating: 4.8,
  },
  {
    id: 6,
    name: "PartyBeat Speaker",
    description: "Portable party speaker with LED lights",
    image: speaker,
    price: "₹3,999",
    originalPrice: "₹7,999",
    discount: "50% OFF",
    category: "Speakers",
    rating: 4.5,
  },
  {
    id: 7,
    name: "HomeCinema Soundbar",
    description: "Wireless soundbar with HDMI ARC",
    image: soundbar,
    price: "₹8,999",
    originalPrice: "₹15,999",
    discount: "44% OFF",
    category: "Soundbars",
    rating: 4.6,
  },
  {
    id: 8,
    name: "FitSound Earbuds",
    description: "Sports earbuds with secure fit",
    image: earbuds,
    price: "₹1,999",
    originalPrice: "₹4,999",
    discount: "60% OFF",
    category: "Earphones",
    rating: 4.4,
  },
];

const categories: Category[] = ["All", "Headphones", "Speakers", "Soundbars", "Earphones"];

const BestSellers = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-primary/50 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Best Sellers
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our most loved audio products this festive season
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? "default" : "outline"}
              className={`${
                selectedCategory === category
                  ? "bg-gradient-gold text-primary shadow-glow-gold"
                  : "border-secondary/50 text-foreground hover:border-secondary hover:text-secondary"
              } transition-all`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              className="bg-card border-border hover:border-secondary transition-all duration-300 overflow-hidden group hover:scale-105 hover:shadow-glow-gold animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 right-4 bg-accent text-white shadow-glow-red">
                  {product.discount}
                </Badge>
                <div className="absolute top-4 left-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xs ${
                        i < Math.floor(product.rating) ? "text-secondary" : "text-muted-foreground"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-secondary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-secondary">{product.price}</span>
                  <span className="text-sm text-muted-foreground line-through">
                    {product.originalPrice}
                  </span>
                </div>

                <Button className="w-full bg-primary hover:bg-gradient-gold hover:text-primary transition-all group/btn">
                  <ShoppingCart className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
