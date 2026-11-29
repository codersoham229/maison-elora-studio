"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SALON_INFO } from "@/data/salonData";
import { Menu, X, Calendar, MessageSquare, Phone, MapPin, Clock } from "lucide-react";

interface NavbarProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "The Atelier", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Rituals", href: "#signature" },
    { label: "Stylists", href: "#team" },
    { label: "Gallery", href: "#gallery" },
    { label: "Sanctuary", href: "#location" },
  ];

  return (
    <>
      {/* Clean Modern Luxury Header (Reference: Juice / High-End Salon Layout) */}
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-300 border-b ${
          isScrolled
            ? "border-elora-champagne/25 shadow-sm"
            : "border-elora-champagne/15"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] sm:h-20 gap-4">
            {/* Left: Brand Identity Logo */}
            <div className="flex-shrink-0">
              <Link
                href="/"
                className="group flex flex-col focus:outline-none"
                aria-label="Maison Élora Studio Home"
              >
                <span className="font-serif text-2xl sm:text-[26px] md:text-3xl tracking-[0.16em] uppercase text-elora-noir group-hover:text-elora-brown transition-colors font-medium">
                  Maison Élora
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-elora-taupe -mt-1 font-sans">
                  Haute Coiffure & Sanctuary
                </span>
              </Link>
            </div>

            {/* Center: Desktop Navigation Links (Responsive spacing, single line) */}
            <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7 2xl:space-x-8" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.18em] text-elora-noir hover:text-elora-champagne-dark whitespace-nowrap py-1 font-medium transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-elora-champagne transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Right: Book Appointment Outlined CTA Button (Guaranteed safe margins, never cut off) */}
            <div className="hidden sm:flex items-center flex-shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-4.5 xl:px-6 py-2 sm:py-2.5 border border-elora-noir bg-white hover:bg-elora-noir text-elora-noir hover:text-elora-ivory text-xs uppercase tracking-[0.16em] xl:tracking-[0.2em] font-semibold transition-all duration-200 shadow-sm active:scale-[0.98] whitespace-nowrap"
              >
                Book Appointment
              </button>
            </div>

            {/* Mobile / Tablet Controls (< lg) */}
            <div className="flex items-center gap-2.5 lg:hidden flex-shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 text-[11px] uppercase tracking-wider font-semibold border border-elora-noir text-elora-noir hover:bg-elora-noir hover:text-elora-ivory shadow-sm active:scale-95 whitespace-nowrap"
              >
                Book
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-elora-noir hover:text-elora-champagne-dark transition-colors focus:outline-none"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-elora-noir/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Menu */}
          <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-elora-ivory shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-l border-elora-champagne/30">
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between pb-6 border-b border-elora-champagne/20">
                <div>
                  <span className="font-serif text-2xl tracking-[0.16em] uppercase text-elora-noir">
                    Maison Élora
                  </span>
                  <p className="text-[9px] uppercase tracking-widest text-elora-taupe">
                    Studio Atelier • Bengaluru
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-elora-noir hover:text-elora-champagne-dark rounded-full focus:outline-none"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="py-6 flex flex-col space-y-4" aria-label="Mobile Navigation">
                {navLinks.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 text-sm uppercase tracking-editorial text-elora-noir hover:text-elora-champagne-dark border-b border-elora-champagne/10 font-medium transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-[10px] text-elora-taupe font-serif">0{idx + 1}</span>
                  </a>
                ))}
              </nav>

              {/* Quick Actions */}
              <div className="mt-4 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 border border-elora-noir bg-elora-noir text-elora-ivory text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 shadow-luxury active:scale-[0.99] transition-transform"
                >
                  <Calendar className="w-4 h-4 text-elora-champagne" />
                  <span>Book Appointment</span>
                </button>

                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-800 text-white text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 active:scale-[0.99] transition-transform"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Concierge</span>
                </a>

                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="w-full py-3 border border-elora-champagne text-elora-noir text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 hover:bg-elora-cream/30 transition-colors"
                >
                  <Phone className="w-4 h-4 text-elora-champagne-dark" />
                  <span>Call {SALON_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Bottom details inside drawer */}
            <div className="pt-6 border-t border-elora-champagne/20 text-xs text-elora-taupe space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-elora-champagne-dark flex-shrink-0 mt-0.5" />
                <span>Suite 401, Galleria Blvd, Indiranagar, Bengaluru</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-elora-champagne-dark flex-shrink-0 mt-0.5" />
                <span>Tue - Sat: 10AM - 8PM | Sun: 11AM - 7PM</span>
              </div>
              <div className="pt-2 flex items-center justify-between text-[10px] text-elora-taupe/80">
                <span>Demo showcase for Smritora</span>
                <Link href="/admin" className="text-elora-champagne-dark hover:underline font-medium">
                  Studio Admin &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}