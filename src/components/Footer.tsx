import { Music, Mail, Phone, MapPin, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary/90 border-t border-secondary/20 py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-gold p-2 rounded-lg shadow-glow-gold">
                <Music className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                SoundSphere
              </span>
            </div>
            <p className="text-muted-foreground">
              Your premium destination for the finest audio gear and unbeatable festive deals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-secondary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#offers" className="text-muted-foreground hover:text-secondary transition-colors">
                  Offers
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-secondary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-secondary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Customer Support</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4 text-secondary" />
                <a href="mailto:support@soundsphere.com" className="hover:text-secondary transition-colors">
                  support@soundsphere.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4 text-secondary" />
                <a href="tel:+911234567890" className="hover:text-secondary transition-colors">
                  +91 1234 567 890
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-card border border-secondary/30 rounded-full flex items-center justify-center hover:bg-gradient-gold hover:border-secondary hover:scale-110 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card border border-secondary/30 rounded-full flex items-center justify-center hover:bg-gradient-gold hover:border-secondary hover:scale-110 transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card border border-secondary/30 rounded-full flex items-center justify-center hover:bg-gradient-gold hover:border-secondary hover:scale-110 transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-muted-foreground mt-4 text-sm">
              Stay updated with the latest deals and product launches!
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-secondary/20 pt-6 text-center">
          <p className="text-muted-foreground">
            © 2025 SoundSphere. All rights reserved. | Crafted with passion for audio enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
