import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, CheckCircle2 } from "lucide-react";

const highlights = [
  "Landscaping & Lawn Care",
  "Spring & Fall Cleanups",
  "Junk & Snow Removal",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-forest-dark"
    >
      {/* Lush green landscaped yard & lawn background */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=2200&q=85"
          alt="Freshly mowed residential lawn and landscaped yard in the Twin Cities"
          className="w-full h-full object-cover object-center"
        />
        {/* High-contrast overlay so text always stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-transparent to-forest-dark/50" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-12 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-dark/80 border border-gold/40 text-xs font-semibold text-gold-light">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>
                Minneapolis, Saint Paul &amp; Surrounding Twin Cities
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
              Reliable Property Services.{" "}
              <span className="text-gold-light">One Local Connection.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              From landscaping and seasonal cleanups to junk removal and snow
              management, Braun &amp; Flowers Cleaning Co. helps Twin Cities
              property owners connect with dependable local service solutions.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-forest-dark font-bold text-sm hover:bg-gold-light transition-all shadow-xl"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/30 font-semibold text-sm hover:bg-white/25 transition-all"
              >
                Explore Our Services
              </a>
            </div>
          </motion.div>

          {/* Right: Solid, high-contrast summary card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="rounded-3xl bg-forest-dark/92 border border-gold/35 p-8 text-white space-y-5 shadow-2xl">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light font-semibold">
                  Twin Cities Metro
                </p>
                <h2 className="text-2xl font-bold mt-1">
                  Fast Scheduling &amp; Free Quotes
                </h2>
              </div>

              <p className="text-sm text-white/85 leading-relaxed">
                Direct local coordination for residential and commercial
                properties across Minneapolis, Saint Paul, Edina, and Saint
                Louis Park.
              </p>

              <ul className="space-y-2.5 pt-1 border-t border-white/15">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold-light shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:16512591746"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-bold text-gold-light transition-colors"
              >
                <Phone className="w-4 h-4" />
                1-651-259-1746
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="relative z-10 border-t border-white/15 bg-forest-dark/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-white/85">
          <span>
            <strong className="text-gold-light">Braun &amp; Flowers Cleaning Co.:</strong>{" "}
            Landscaping • Cleanups • Junk Removal • Snow Removal
          </span>
          <a href="#services" className="text-gold-light font-semibold hover:underline">
            View All Services ↓
          </a>
        </div>
      </div>
    </section>
  );
}