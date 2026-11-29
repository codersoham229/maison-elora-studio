"use client";

import Image from "next/image";
import { Calendar, ArrowDown, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-elora-noir">
      {/* Background Photography with Editorial Luxury Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85"
          alt="Maison Élora Studio Luxury Interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 animate-fade-in"
        />
        {/* Layered dark editorial tint with warm champagne tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-elora-noir via-elora-noir/75 to-elora-noir/45" />
        <div className="absolute inset-0 bg-radial-dark" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center text-elora-ivory">
        {/* Top Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 border border-elora-champagne/40 bg-elora-noir/60 backdrop-blur-md rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-elora-champagne mb-4 animate-fade-in">
          <Sparkles className="w-3 h-3 text-elora-champagne" />
          <span>Haute Coiffure & Restorative Beauty Sanctuary</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[0.05em] text-elora-ivory font-light leading-[1.1] sm:leading-[1.08] text-balance">
          The Art of <span className="italic font-normal text-elora-champagne-light">Understated</span> Luxury Grooming
        </h1>

        {/* Brand Subtitle / Messaging */}
        <p className="mt-4 sm:mt-5 max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-elora-cream/80 font-light leading-relaxed">
          Where Parisian architectural cutting meets biocompatible botanical treatments. Experience a private sanctuary engineered for discerning clientele who seek effortless elegance.
        </p>

        {/* Streamlined Call to Actions */}
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-7 sm:px-9 py-3.5 bg-elora-champagne text-elora-noir font-medium text-xs sm:text-sm uppercase tracking-[0.2em] hover:bg-elora-champagne-light transition-all duration-300 shadow-luxury hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5 text-elora-noir" />
            <span>Book an Appointment</span>
          </button>

          <a
            href="#services"
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 border border-elora-champagne/50 text-elora-cream hover:text-elora-ivory hover:border-elora-champagne hover:bg-elora-noir/40 backdrop-blur-sm font-medium text-xs sm:text-sm uppercase tracking-[0.18em] transition-all duration-300 flex items-center justify-center"
          >
            <span>Explore Services & Pricing</span>
          </a>
        </div>

        {/* Luxury Hallmarks Bar - Streamlined */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-7 border-t border-elora-champagne/20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-left">
          <div className="border-l border-elora-champagne/30 pl-3 sm:pl-4">
            <span className="font-serif text-xl sm:text-2xl text-elora-champagne font-light block">
              15+ Yrs
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-elora-cream/70 block mt-0.5">
              Parisian & London Atelier Lineage
            </span>
          </div>

          <div className="border-l border-elora-champagne/30 pl-3 sm:pl-4">
            <span className="font-serif text-xl sm:text-2xl text-elora-champagne font-light block">
              100%
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-elora-cream/70 block mt-0.5">
              Ammonia-Free Formulations
            </span>
          </div>

          <div className="border-l border-elora-champagne/30 pl-3 sm:pl-4">
            <span className="font-serif text-xl sm:text-2xl text-elora-champagne font-light block">
              Private
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-elora-cream/70 block mt-0.5">
              Acoustic Consultation Suites
            </span>
          </div>

          <div className="border-l border-elora-champagne/30 pl-3 sm:pl-4">
            <span className="font-serif text-xl sm:text-2xl text-elora-champagne font-light block">
              4.9 / 5
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-elora-cream/70 block mt-0.5">
              Discerning Guest Acclaim
            </span>
          </div>
        </div>
      </div>

      {/* Down arrow indicator */}
      <a
        href="#about"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-elora-cream/60 hover:text-elora-champagne transition-colors p-2"
        aria-label="Scroll down to Atelier Introduction"
      >
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
