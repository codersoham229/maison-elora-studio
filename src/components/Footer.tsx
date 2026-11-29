"use client";

import { SALON_INFO } from "@/data/salonData";
import { Phone, Mail, MapPin, MessageSquare, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const exploreLinks = [
    { label: "The Atelier", href: "#about" },
    { label: "Services & Pricing", href: "#services" },
    { label: "Stylists", href: "#team" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#location" },
  ];

  return (
    <footer className="bg-elora-noir text-elora-ivory/90 relative overflow-hidden border-t border-elora-champagne/20">
      {/* Subtle radial ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-32 bg-radial-dark pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 relative z-10">
        {/* Main 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pb-10 border-b border-elora-champagne/15">
          {/* Column 1 — Brand */}
          <div className="space-y-3">
            <div>
              <span className="font-serif text-2xl sm:text-3xl tracking-[0.18em] uppercase text-elora-ivory block font-light">
                Maison Élora
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-elora-champagne font-sans block mt-1">
                Haute Coiffure & Beauty Sanctuary
              </span>
            </div>
            <p className="text-xs text-elora-cream/70 leading-relaxed font-light line-clamp-2 max-w-sm">
              An editorial retreat for bespoke personal grooming, architectural styling, and restorative rituals in Indiranagar.
            </p>
          </div>

          {/* Column 2 — Explore */}
          <div className="md:pl-6 lg:pl-10">
            <h3 className="text-xs uppercase tracking-[0.22em] text-elora-champagne font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-xs text-elora-cream/75">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-elora-champagne transition-colors duration-150 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] text-elora-champagne font-semibold mb-4">
              Contact
            </h3>
            <div className="space-y-2.5 text-xs text-elora-cream/75">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-elora-champagne flex-shrink-0" />
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="hover:text-elora-champagne transition-colors"
                >
                  Phone: {SALON_INFO.phone}
                </a>
              </p>

              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-elora-champagne flex-shrink-0" />
                <a
                  href={`mailto:${SALON_INFO.email}`}
                  className="hover:text-elora-champagne transition-colors"
                >
                  Email: {SALON_INFO.email}
                </a>
              </p>

              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-elora-champagne flex-shrink-0" />
                <span>Location: Indiranagar, Bengaluru.</span>
              </p>

              <div className="pt-1">
                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Concierge &rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-elora-cream/60">
          <p>
            &copy; {new Date().getFullYear()} Maison Élora. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="hover:text-elora-cream cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span>•</span>
            <span className="hover:text-elora-cream cursor-pointer transition-colors">
              Terms & Conditions
            </span>
            <span>•</span>
            <span className="text-elora-champagne-light">
              Designed by Smritora
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-elora-champagne hover:text-elora-cream transition-colors uppercase tracking-wider text-[10px]"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
