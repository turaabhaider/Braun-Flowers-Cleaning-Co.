import React from "react";
import { motion } from "framer-motion";
import {
  Trees,
  Leaf,
  Trash2,
  Snowflake,
  Wrench,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Landscaping",
    description:
      "Professional outdoor property improvements and landscape maintenance.",
    icon: Trees,
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Seasonal Cleanups",
    description:
      "Spring and fall property cleanups to keep outdoor spaces neat and maintained.",
    icon: Leaf,
    image:
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Junk Removal",
    description:
      "Convenient removal of unwanted items and property debris.",
    icon: Trash2,
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Snow Removal",
    description:
      "Seasonal snow management and commercial snowplowing solutions.",
    icon: Snowflake,
    image:
      "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Property Maintenance",
    description:
      "Reliable solutions for maintaining residential and commercial properties.",
    icon: Wrench,
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Full-Spectrum Property Care
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-3xl overflow-hidden bg-warmwhite border border-slate-200/80 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 w-11 h-11 rounded-2xl bg-forest text-gold-light flex items-center justify-center shadow">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-forest mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-charcoal/80 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold transition-colors"
                  >
                    Inquire Now
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}