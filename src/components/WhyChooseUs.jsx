import React from "react";
import { motion } from "framer-motion";
import {
  Handshake,
  Clock,
  Building2,
  Layers,
  BadgeDollarSign,
  MapPin,
} from "lucide-react";

const items = [
  {
    title: "Reliable Local Contractor Connections",
    icon: Handshake,
  },
  {
    title: "Fast Scheduling",
    icon: Clock,
  },
  {
    title: "Residential & Commercial Solutions",
    icon: Building2,
  },
  {
    title: "Multiple Property Services",
    icon: Layers,
  },
  {
    title: "Free Quotes",
    icon: BadgeDollarSign,
  },
  {
    title: "Twin Cities Service Coverage",
    icon: MapPin,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-24 bg-warmwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Property Services Made Simple
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-gold/50 transition-colors flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-forest text-gold-light flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-forest leading-snug">
                  {item.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}