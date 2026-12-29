import React from "react";
import { Building2, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/15">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gold text-forest-dark flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="font-heading text-base font-bold">
                Braun &amp; Flowers Cleaning Co.
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              Connecting Twin Cities Property Owners with Reliable Local
              Services.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold mb-3">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#services" className="hover:text-white">Our Services</a></li>
              <li><a href="#service-areas" className="hover:text-white">Service Areas</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold mb-3">
              Services Overview
            </h4>
            <ul className="space-y-1.5 text-sm text-white/75">
              <li>Landscaping</li>
              <li>Seasonal Cleanups</li>
              <li>Junk Removal</li>
              <li>Snow Removal</li>
              <li>Property Maintenance</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold mb-3">
              Contact &amp; Area
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a href="tel:16512591746" className="hover:text-white">
                  1-651-259-1746
                </a>
              </li>
              <li>
                <a
                  href="mailto:dameon.snowbegone@gmail.com"
                  className="hover:text-white break-all"
                >
                  dameon.snowbegone@gmail.com
                </a>
              </li>
              <li>Minneapolis, MN • Twin Cities Metro</li>
              <li>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-1 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
                >
                  Facebook
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-white/65">
          protoype from dixio for Braun &amp; Flowers Cleaning Co.
        </div>
      </div>
    </footer>
  );
}