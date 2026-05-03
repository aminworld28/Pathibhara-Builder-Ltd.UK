import { motion } from "motion/react";
import { Menu, X, Hammer, HardHat, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { fetchOffers } from "@/src/pages/Offers";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Offers", href: "/offers", prefetch: true },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const queryClient = useQueryClient();

  const handlePrefetch = (link: any) => {
    if (link.name === "Offers") {
      queryClient.prefetchQuery({
        queryKey: ["offers"],
        queryFn: fetchOffers,
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed left-1/2 -translate-x-1/2 z-[9999] transition-all duration-300",
        scrolled 
          ? "top-0 w-full max-w-none bg-white/95 backdrop-blur-md shadow-lg py-3 rounded-none" 
          : "top-6 w-[calc(100%-3rem)] max-w-7xl bg-white py-4 rounded-3xl shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <img 
              src="/src/models/logo.png" 
              alt="Pathibhara Builder Logo" 
              className="h-14 w-14 rounded-xl object-cover shadow-md ring-2 ring-brand-accent/20"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg uppercase tracking-tighter text-zinc-900 leading-none">
                Pathibhara Builder<span className="text-brand-accent"> Ltd</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onMouseEnter={() => handlePrefetch(link)}
                className={cn(
                  "transition-colors hover:text-brand-accent",
                  location.pathname === link.href 
                    ? "text-zinc-900" 
                    : ""
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden bg-white overflow-hidden border-b border-neutral-100"
      >
        <div className="px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block text-lg font-display font-semibold",
                location.pathname === link.href ? "text-brand-accent" : "text-brand-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-brand-primary text-white py-4 rounded-sm font-bold"
          >
            Free Quote
          </Link>
        </div>
      </motion.div>
    </nav>
  );
}
