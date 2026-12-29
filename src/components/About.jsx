import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Convenient single point of contact for multiple property needs",
  "Dependable connections with local Twin Cities contractors",
  "Responsive, fast scheduling for seasonal and urgent jobs",
  "Focused on homeowner and commercial customer satisfaction",
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-warmwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=85"
              alt="Clean residential exterior and landscaping maintenance"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="hidden sm:block absolute -z-10 -bottom-5 -right-5 w-48 h-48 rounded-3xl bg-gold-soft" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            About Us
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest leading-tight">
            Your Local Connection for Property Maintenance
          </h2>
          <p className="text-charcoal/85 leading-relaxed">
            Braun &amp; Flowers Cleaning Co. connects homeowners and commercial
            property owners across the Twin Cities with reliable local
            contractors for property maintenance and seasonal services.
          </p>
          <p className="text-charcoal/85 leading-relaxed">
            Instead of juggling separate calls for every season, we streamline
            the process with responsive scheduling, straightforward free quotes,
            and dependable local connections.
          </p>

          <ul className="space-y-3 pt-1">
            {highlights.map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-3 text-sm font-medium text-forest"
              >
                <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}