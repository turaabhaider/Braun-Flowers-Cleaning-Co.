import React from "react";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-forest text-white text-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
          Ready to Get Your Property Taken Care Of?
        </h2>
        <p className="text-white/85 leading-relaxed">
          Whether you need landscaping, seasonal cleanup, junk removal, or snow
          removal, get connected with the right local service solution.
        </p>
        <div className="pt-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-forest-dark font-bold text-sm hover:bg-gold-light transition-colors shadow-xl"
          >
            Request Your Free Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}