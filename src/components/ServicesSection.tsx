"use client";

import { useState } from "react";
import Image from "next/image";
import { SERVICES } from "@/data/salonData";
import { ServiceCategory } from "@/types/salon";
import { Clock, Check, Calendar, Sparkles, Info, ChevronDown, ChevronUp } from "lucide-react";

interface ServicesSectionProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | "All">("All");
  const [showAll, setShowAll] = useState(false);

  // Short, elegant category tabs for optimal responsive layout
  const categoryTabs: { label: string; value: ServiceCategory | "All"; count: number }[] = [
    { label: "Featured", value: "All", count: 6 },
    { label: "Haircuts", value: "Haircuts and styling", count: 4 },
    { label: "Colour", value: "Hair colouring", count: 4 },
    { label: "Treatments", value: "Hair treatments", count: 3 },
    { label: "Facials", value: "Skin and facial treatments", count: 3 },
    { label: "Bridal", value: "Bridal and occasion styling", count: 3 },
    { label: "Nails", value: "Nail care", count: 2 },
  ];

  // Curate 1 premier signature service per category (6 cards total)
  const featuredIds = [
    "couture-haircut-styling",
    "french-balayage-couture",
    "caviar-scalp-metamorphosis",
    "gold-cellular-radiance-facial",
    "royal-maharani-bridal-couture",
    "japanese-gel-couture-manicure",
  ];
  const featuredServices = SERVICES.filter((s) => featuredIds.includes(s.id));

  const displayedServices =
    activeCategory === "All"
      ? showAll
        ? SERVICES
        : featuredServices
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-elora-ivory-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-elora-champagne-dark font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Treatment Atelier</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-elora-noir font-light tracking-tight">
            Services & <span className="italic font-normal text-elora-brown">Investment</span>
          </h2>
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-elora-taupe font-light leading-relaxed">
            Every service begins with a customized consultation, complimentary botanical scalp diagnosis, and bespoke styling regimen.
          </p>

          {/* Illustrative pricing badge */}
          <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 bg-elora-cream/50 border border-elora-champagne/30 text-[10px] text-elora-brown rounded-full">
            <Info className="w-3 h-3 text-elora-champagne-dark" />
            <span>Fictional showcase prices in INR (₹) for demonstration</span>
          </div>
        </div>

        {/* Clean, Responsive Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto touch-pan-x pb-3 mb-8 gap-2 scrollbar-none">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.value;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.value);
                  setShowAll(false);
                }}
                className={`px-3.5 sm:px-4 py-2 text-xs uppercase tracking-editorial font-medium rounded-none whitespace-nowrap transition-all duration-200 border ${
                  isActive
                    ? "bg-elora-noir text-elora-ivory border-elora-noir shadow-sm"
                    : "bg-white text-elora-brown hover:bg-elora-cream/40 border-elora-champagne/25"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Services Grid (Compact, Curated & Balanced) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-elora-champagne/30 hover:border-elora-champagne transition-all duration-300 flex flex-col justify-between shadow-luxury hover:shadow-xl group"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-elora-cream">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-elora-noir/60 via-transparent to-transparent" />

                  {/* Category Pill */}
                  <span className="absolute top-2.5 left-2.5 bg-elora-noir/80 backdrop-blur-sm text-elora-cream text-[9px] uppercase tracking-widest px-2 py-0.5">
                    {service.category}
                  </span>

                  {service.badge && (
                    <span className="absolute top-2.5 right-2.5 bg-elora-champagne text-elora-noir font-semibold text-[9px] uppercase tracking-widest px-2 py-0.5 shadow-sm">
                      {service.badge}
                    </span>
                  )}

                  {/* Duration on image */}
                  <div className="absolute bottom-2 left-2.5 text-white text-[10px] flex items-center gap-1 font-light">
                    <Clock className="w-3 h-3 text-elora-champagne-light" />
                    <span>~{service.durationMinutes} mins</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="font-serif text-lg text-elora-noir group-hover:text-elora-brown transition-colors leading-snug">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-[13px] font-sans text-elora-brown/85 leading-[1.6] font-normal line-clamp-2">
                    {service.description}
                  </p>

                  {/* Included benefits */}
                  <div className="mt-3 pt-2.5 border-t border-elora-champagne/15 space-y-1">
                    {service.benefits.slice(0, 2).map((b) => (
                      <div key={b} className="flex items-start gap-1.5 text-[11px] text-elora-brown/90 leading-tight">
                        <Check className="w-3 h-3 text-elora-champagne-dark flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Price & CTA */}
              <div className="p-4 sm:p-5 pt-0 mt-2 border-t border-elora-champagne/15 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-elora-taupe block">
                    From
                  </span>
                  <span className="font-serif text-xl text-elora-noir font-medium">
                    ₹{service.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking(service.id)}
                  className="px-3.5 py-2 bg-elora-noir hover:bg-elora-brown text-elora-ivory text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-1.5 shadow-sm active:scale-95"
                >
                  <Calendar className="w-3 h-3 text-elora-champagne" />
                  <span>Reserve</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All / Collapse Toggle in Featured Mode */}
        {activeCategory === "All" && (
          <div className="mt-8 sm:mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-3 border border-elora-champagne/60 bg-white hover:bg-elora-cream/40 text-elora-brown text-xs uppercase tracking-[0.18em] font-medium transition-all shadow-sm active:scale-98"
            >
              <span>{showAll ? "Show Curated Highlights (6)" : `View Complete Treatment Menu (${SERVICES.length})`}</span>
              {showAll ? <ChevronUp className="w-4 h-4 text-elora-champagne-dark" /> : <ChevronDown className="w-4 h-4 text-elora-champagne-dark" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}