import React, { useState, useEffect } from "react";
import { Building2, Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-forest-dark/95 backdrop-blur-lg shadow-lg py-3 border-b border-gold/25"
          : "bg-gradient-to-b from-forest-dark/85 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gold text-forest-dark flex items-center justify-center shadow-sm">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-sm sm:text-base font-bold text-white tracking-tight">
              Braun &amp; Flowers
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-light font-semibold">
              Cleaning Co.
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-white/90 hover:text-gold-light transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gold text-forest-dark text-sm font-bold hover:bg-gold-light transition-colors shadow-md"
          >
            Get a Free Quote
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2.5 rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-forest-dark border-t border-white/10 mt-3"
          >
            <div className="px-4 py-5 space-y-2">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-white/90 hover:bg-white/10"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="w-full text-center px-5 py-3 rounded-full bg-gold text-forest-dark text-sm font-bold"
                >
                  Get a Free Quote
                </a>
                <a
                  href="tel:16512591746"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 text-white text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-gold-light" />
                  1-651-259-1746
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}