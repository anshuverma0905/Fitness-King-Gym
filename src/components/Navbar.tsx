import { useState, useEffect } from "react";
import { Menu, X, Dumbbell, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GYM_CONFIG } from "../data";

interface NavbarProps {
  onOpenInquiry: (initialPlan?: string) => void;
}

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Choose Us", href: "#why-choose-us" },
    { name: "Our Services", href: "#services" },
    { name: "Memberships", href: "#memberships" },
    { name: "Gallery", href: "#gallery" },
    { name: "Our Coaches", href: "#coaches" },
    { name: "Contact & Location", href: "#contact" }
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 border-b border-brand-red/20 py-3 backdrop-blur-md shadow-lg"
          : "bg-gradient-to-b from-black/80 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="bg-brand-red p-2 rounded-lg group-hover:bg-brand-gold transition-colors duration-300">
              <Dumbbell className="h-6 w-6 text-black stroke-[2.5]" id="logo-icon" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-2xl italic tracking-tighter text-white leading-none group-hover:text-brand-gold transition-colors duration-300">
                FITNESS <span className="text-brand-red">KING</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-sans text-brand-gold font-extrabold">
                Premium Health Club • Ballia
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors duration-200 relative pb-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-red transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${GYM_CONFIG.phone}`}
              className="flex items-center gap-2 border border-gray-700 hover:border-brand-gold text-gray-300 hover:text-brand-gold px-4 py-2 rounded-full text-xs font-bold transition-all duration-300"
            >
              <Phone className="h-3.5 w-3.5 text-brand-gold" />
              Call Coach
            </a>
            <button
              onClick={() => onOpenInquiry()}
              className="bg-brand-red hover:bg-brand-red-hover text-white font-bold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all duration-350 shadow-md neon-glow-red hover:scale-105"
            >
              Get Free Pass
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href={`tel:${GYM_CONFIG.phone}`}
              className="p-2 bg-brand-gray border border-gray-800 rounded-full text-brand-gold"
              title="Call Gym Owner"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white hover:bg-brand-gray rounded-lg transition-colors border border-transparent hover:border-gray-800"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6 text-brand-red" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-brand-dark/98 border-b border-gray-900 shadow-2xl overflow-hidden backdrop-blur-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 rounded-lg text-base font-semibold text-gray-300 hover:bg-brand-gray hover:text-brand-red transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-gray-800 flex flex-col gap-3 px-4">
                <a
                  href={`tel:${GYM_CONFIG.phone}`}
                  className="flex items-center justify-center gap-2 border border-gray-800 text-center text-gray-300 py-3 rounded-full font-bold hover:bg-brand-gray transition-all text-sm"
                >
                  <Phone className="h-4 w-4 text-brand-gold" />
                  Call Now: {GYM_CONFIG.phoneDisplay}
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenInquiry();
                  }}
                  className="bg-brand-red text-white text-center font-bold py-3.5 rounded-full text-sm uppercase tracking-wider transition-all shadow-md neon-glow-red hover:bg-brand-red-hover"
                >
                  Book 1-Day Trial Pass
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
