import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, ExternalLink } from "lucide-react";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  serviceNeeded: "Landscaping",
  propertyLocation: "",
  projectDetails: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [readyNotice, setReadyNotice] = useState(false);

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Free Quote Request: ${form.serviceNeeded} — ${form.propertyLocation}`
    );
    const body = encodeURIComponent(
      `Full Name: ${form.fullName}\nPhone: ${form.phone}\nEmail: ${form.email}\nService Needed: ${form.serviceNeeded}\nProperty Location: ${form.propertyLocation}\n\nProject Details:\n${form.projectDetails}`
    );
    window.location.href = `mailto:dameon.snowbegone@gmail.com?subject=${subject}&body=${body}`;
    setReadyNotice(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-warmwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Contact Us
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-forest">
            Request Your Free Quote
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="tel:16512591746"
              className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:shadow-md transition-shadow flex items-center gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-forest text-gold-light flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                  Phone
                </p>
                <p className="font-bold text-forest">1-651-259-1746</p>
              </div>
            </a>

            <a
              href="mailto:dameon.snowbegone@gmail.com"
              className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:shadow-md transition-shadow flex items-center gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-forest text-gold-light flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                  Email
                </p>
                <p className="font-bold text-forest break-all text-sm sm:text-base">
                  dameon.snowbegone@gmail.com
                </p>
              </div>
            </a>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-forest text-gold-light flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                  Location &amp; Service Area
                </p>
                <p className="font-bold text-forest">Minneapolis, Minnesota</p>
                <p className="text-xs text-charcoal/75">
                  Twin Cities Metropolitan Area
                </p>
              </div>
            </div>
          </div>

          {/* Quote Form (opens user's email client via mailto — no fake delivery message) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/80 shadow-sm">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-forest mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-warmwhite border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-forest mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-warmwhite border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-forest mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-warmwhite border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>
                <div>
                  <label htmlFor="serviceNeeded" className="block text-sm font-semibold text-forest mb-1.5">
                    Service Needed *
                  </label>
                  <select
                    id="serviceNeeded"
                    name="serviceNeeded"
                    value={form.serviceNeeded}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-warmwhite border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    <option value="Landscaping">Landscaping</option>
                    <option value="Seasonal Cleanups">Seasonal Cleanups</option>
                    <option value="Junk Removal">Junk Removal</option>
                    <option value="Snow Removal">Snow Removal</option>
                    <option value="Property Maintenance">Property Maintenance</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="propertyLocation" className="block text-sm font-semibold text-forest mb-1.5">
                  Property Location *
                </label>
                <input
                  id="propertyLocation"
                  name="propertyLocation"
                  type="text"
                  required
                  placeholder="e.g., Minneapolis, Edina, Saint Paul..."
                  value={form.propertyLocation}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-xl bg-warmwhite border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>

              <div>
                <label htmlFor="projectDetails" className="block text-sm font-semibold text-forest mb-1.5">
                  Project Details *
                </label>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  rows={4}
                  required
                  value={form.projectDetails}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-xl bg-warmwhite border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-forest text-white font-bold text-sm hover:bg-forest-light transition-colors shadow-md"
              >
                <Send className="w-4 h-4 text-gold-light" />
                Request My Free Quote
              </button>

              {readyNotice && (
                <p className="text-xs text-forest bg-gold-soft border border-gold/30 rounded-xl p-3.5 text-center">
                  Your default email app should open with your quote details
                  pre-filled. Send the email there—or call{" "}
                  <a href="tel:16512591746" className="font-bold underline">
                    1-651-259-1746
                  </a>{" "}
                  directly to connect.{" "}
                  <ExternalLink className="inline w-3 h-3 ml-0.5" />
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}