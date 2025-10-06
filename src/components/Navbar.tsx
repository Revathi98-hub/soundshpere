import { useState, useEffect, useRef } from "react";
import { ShoppingCart, User, Music, LogOut, Package, Settings, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { userRole, userName, isLoggedIn, logout } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    navigate("/");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-primary/95 backdrop-blur-lg shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-gradient-gold p-2 rounded-lg shadow-glow-gold group-hover:scale-110 transition-transform">
              <Music className="w-6 h-6 text-primary" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              SoundSphere
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-10">
            <Link 
              to="/" 
              className={`text-foreground hover:text-secondary transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full ${
                location.pathname === '/' ? 'text-secondary after:w-full' : ''
              }`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`text-foreground hover:text-secondary transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full ${
                location.pathname === '/products' ? 'text-secondary after:w-full' : ''
              }`}
            >
              Products
            </Link>
            <a href="#offers" className="text-foreground hover:text-secondary transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full">
              Offers
            </a>
            <a href="#about" className="text-foreground hover:text-secondary transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-secondary transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full">
              Contact
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-secondary/20 hover:text-secondary transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </Button>
            
            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="hover:bg-secondary/20 hover:text-secondary transition-colors"
              >
                <User className="w-5 h-5" />
              </Button>

              {isLoggedIn && userName && (
                <span className="hidden md:block absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-secondary whitespace-nowrap">
                  Hi, {userName}
                </span>
              )}

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-56 bg-popover border border-border rounded-2xl shadow-lg overflow-hidden z-50"
                  >
                    {!isLoggedIn ? (
                      <div className="py-2">
                        <button
                          onClick={() => {
                            navigate("/login?role=user");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-3"
                        >
                          <User className="w-4 h-4" />
                          Login as User
                        </button>
                        <button
                          onClick={() => {
                            navigate("/login?role=admin");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-3"
                        >
                          <Settings className="w-4 h-4" />
                          Login as Admin
                        </button>
                        <div className="my-2 h-px bg-border" />
                        <button
                          onClick={() => {
                            navigate("/signup");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-3 text-secondary font-medium"
                        >
                          <User className="w-4 h-4" />
                          Create Account
                        </button>
                      </div>
                    ) : userRole === "admin" ? (
                      <div className="py-2">
                        <button
                          onClick={() => {
                            navigate("/admin");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-3"
                        >
                          <Settings className="w-4 h-4" />
                          Admin Dashboard
                        </button>
                        <button
                          onClick={() => {
                            navigate("/admin/products");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-3"
                        >
                          <Package className="w-4 h-4" />
                          Manage Products
                        </button>
                        <div className="my-2 h-px bg-border" />
                        <button
                          onClick={handleLogout}
                          className="w-full px-4 py-2.5 text-left hover:bg-destructive/90 hover:text-destructive-foreground transition-colors flex items-center gap-3 text-destructive"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    ) : (
                      <div className="py-2">
                        <button
                          onClick={() => {
                            navigate("/account");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-3"
                        >
                          <User className="w-4 h-4" />
                          My Account
                        </button>
                        <button
                          onClick={() => {
                            navigate("/orders");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-3"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          My Orders
                        </button>
                        <div className="my-2 h-px bg-border" />
                        <button
                          onClick={handleLogout}
                          className="w-full px-4 py-2.5 text-left hover:bg-destructive/90 hover:text-destructive-foreground transition-colors flex items-center gap-3 text-destructive"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
