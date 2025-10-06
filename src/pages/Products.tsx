import { useState } from "react";
import { Search, Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import headphonesImg from "@/assets/headphones.jpg";
import speakerImg from "@/assets/speaker.jpg";
import soundbarImg from "@/assets/soundbar.jpg";
import earbudsImg from "@/assets/earbuds.jpg";

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  rating: number;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Headphones",
    image: headphonesImg,
    rating: 4.8,
    originalPrice: 15999,
    discountedPrice: 9999,
    discount: 38,
  },
  {
    id: 2,
    name: "Portable Bluetooth Speaker",
    category: "Speakers",
    image: speakerImg,
    rating: 4.6,
    originalPrice: 8999,
    discountedPrice: 5999,
    discount: 33,
  },
  {
    id: 3,
    name: "Smart Soundbar System",
    category: "Soundbars",
    image: soundbarImg,
    rating: 4.9,
    originalPrice: 29999,
    discountedPrice: 19999,
    discount: 33,
  },
  {
    id: 4,
    name: "True Wireless Earbuds",
    category: "Earbuds",
    image: earbudsImg,
    rating: 4.7,
    originalPrice: 6999,
    discountedPrice: 3999,
    discount: 43,
  },
  {
    id: 5,
    name: "Studio Monitor Headphones",
    category: "Headphones",
    image: headphonesImg,
    rating: 4.9,
    originalPrice: 24999,
    discountedPrice: 17999,
    discount: 28,
  },
  {
    id: 6,
    name: "Waterproof Speaker",
    category: "Speakers",
    image: speakerImg,
    rating: 4.5,
    originalPrice: 5999,
    discountedPrice: 3499,
    discount: 42,
  },
  {
    id: 7,
    name: "Dolby Atmos Soundbar",
    category: "Soundbars",
    image: soundbarImg,
    rating: 4.8,
    originalPrice: 39999,
    discountedPrice: 27999,
    discount: 30,
  },
  {
    id: 8,
    name: "Noise Cancelling Earbuds",
    category: "Earbuds",
    image: earbudsImg,
    rating: 4.6,
    originalPrice: 8999,
    discountedPrice: 5499,
    discount: 39,
  },
];

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price" | "rating" | "bestsellers">("default");

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price") {
        return a.discountedPrice - b.discountedPrice;
      } else if (sortBy === "rating") {
        return b.rating - a.rating;
      } else if (sortBy === "bestsellers") {
        return b.discount - a.discount;
      }
      return 0;
    });

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={`w-4 h-4 ${
              index < Math.floor(rating)
                ? "fill-secondary text-secondary"
                : "text-muted-foreground"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
              Premium Sound Products
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover the perfect audio gear for your lifestyle
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8 max-w-2xl mx-auto animate-scale-in">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search sound accessories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg rounded-2xl border-2 border-secondary/30 bg-card focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:shadow-glow-gold transition-all duration-300"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
            <Button
              variant={sortBy === "default" ? "default" : "outline"}
              onClick={() => setSortBy("default")}
              className={`${
                sortBy === "default"
                  ? "bg-gradient-gold text-primary hover:shadow-glow-gold"
                  : "border-secondary/30 text-foreground hover:border-secondary hover:text-secondary"
              } transition-all duration-300`}
            >
              All Products
            </Button>
            <Button
              variant={sortBy === "price" ? "default" : "outline"}
              onClick={() => setSortBy("price")}
              className={`${
                sortBy === "price"
                  ? "bg-gradient-gold text-primary hover:shadow-glow-gold"
                  : "border-secondary/30 text-foreground hover:border-secondary hover:text-secondary"
              } transition-all duration-300`}
            >
              Price: Low to High
            </Button>
            <Button
              variant={sortBy === "rating" ? "default" : "outline"}
              onClick={() => setSortBy("rating")}
              className={`${
                sortBy === "rating"
                  ? "bg-gradient-gold text-primary hover:shadow-glow-gold"
                  : "border-secondary/30 text-foreground hover:border-secondary hover:text-secondary"
              } transition-all duration-300`}
            >
              Top Rated
            </Button>
            <Button
              variant={sortBy === "bestsellers" ? "default" : "outline"}
              onClick={() => setSortBy("bestsellers")}
              className={`${
                sortBy === "bestsellers"
                  ? "bg-gradient-gold text-primary hover:shadow-glow-gold"
                  : "border-secondary/30 text-foreground hover:border-secondary hover:text-secondary"
              } transition-all duration-300`}
            >
              Best Sellers
            </Button>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-card rounded-2xl overflow-hidden border border-secondary/20 hover:border-secondary/50 hover:shadow-glow-gold transition-all duration-300 hover:scale-105 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Product Image */}
                <div className="relative overflow-hidden h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Discount Badge */}
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                    {product.discount}% OFF
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    {renderStars(product.rating)}
                    <span className="text-sm text-muted-foreground">
                      {product.rating}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-secondary">
                      ₹{product.discountedPrice.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    className="w-full bg-gradient-gold text-primary hover:shadow-glow-gold hover:scale-105 transition-all duration-300 font-bold"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <p className="text-2xl text-muted-foreground">
                No products found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
