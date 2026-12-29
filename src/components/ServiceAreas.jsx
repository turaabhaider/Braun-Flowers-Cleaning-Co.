import React from "react";
import { MapPin } from "lucide-react";

const areas = [
  "Minneapolis, MN",
  "Saint Paul, MN",
  "Edina, MN",
  "Saint Louis Park, MN",
  "Surrounding Twin Cities Communities",
];

export default function ServiceAreas() {
  return (
    <section id="service-areas" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-warmwhite border border-slate-200/80 p-8 sm:p-12 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Service Areas
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-forest leading-tight">
                Proudly Connecting Communities Across the Twin Cities
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {areas.map((area) => (
                <div
                  key={area}
                  className="p-4 rounded-2xl bg-white border border-slate-200/70 flex items-center gap-3 shadow-sm"
                >
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-sm font-semibold text-forest">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Twin Cities Metro Map Illustration */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-sm h-64 rounded-3xl bg-forest text-white p-6 flex flex-col justify-between overflow-hidden shadow-lg">
              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.22em] text-gold-light font-semibold">
                  Metropolitan Coverage
                </span>
                <h3 className="text-2xl font-bold mt-1">Twin Cities, MN</h3>
              </div>
              <div className="relative z-10 flex items-center gap-2 text-xs text-white/85">
                <MapPin className="w-4 h-4 text-gold-light shrink-0" />
                <span>Primary Hub: Minneapolis, Minnesota</span>
              </div>
              <svg
                viewBox="0 0 200 120"
                className="absolute -right-6 -bottom-4 w-56 h-40 text-gold opacity-25"
                aria-hidden="true"
              >
                <circle cx="100" cy="60" r="46" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
                <circle cx="100" cy="60" r="24" fill="currentColor" fillOpacity="0.25" />
                <circle cx="100" cy="60" r="6" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}