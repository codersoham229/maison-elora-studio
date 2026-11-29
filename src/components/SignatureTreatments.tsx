import Image from "next/image";
import { SERVICES } from "@/data/salonData";
import { Sparkles, Clock, Check, Calendar } from "lucide-react";

interface SignatureTreatmentsProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function SignatureTreatments({ onOpenBooking }: SignatureTreatmentsProps) {
  const signatureServices = SERVICES.filter((s) => s.signature).slice(0, 4);

  return (
    <section id="signature" className="py-14 sm:py-20 bg-elora-noir text-elora-ivory relative overflow-hidden">
      {/* Subtle radial ambient light */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-radial-dark pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-elora-champagne font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pinnacle Protocols</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-elora-ivory font-light tracking-tight">
            Our Signature <span className="italic font-normal text-elora-champagne-light">Rituals</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-elora-cream/70 font-light leading-relaxed">
            Multi-stage, sensory experiences developed over a decade of clinical and creative practice with rare botanical extracts and advanced peptide technologies.
          </p>
        </div>

        {/* 2x2 Signature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {signatureServices.map((service, index) => (
            <div
              key={service.id}
              className="bg-elora-noir-card border border-elora-champagne/25 hover:border-elora-champagne/60 transition-all duration-300 flex flex-col sm:flex-row group overflow-hidden shadow-luxury-dark"
            >
              {/* Image side */}
              <div className="sm:w-2/5 relative min-h-[200px] sm:min-h-full overflow-hidden bg-elora-charcoal">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-elora-noir/80 via-transparent to-transparent sm:hidden" />
                {service.badge && (
                  <span className="absolute top-3 left-3 bg-elora-champagne text-elora-noir text-[9px] uppercase tracking-widest font-semibold px-2 py-0.5 shadow-md">
                    {service.badge}
                  </span>
                )}
              </div>

              {/* Text & Action side */}
              <div className="sm:w-3/5 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-elora-champagne-light mb-1.5">
                    <span className="font-mono text-elora-taupe-light">0{index + 1} • {service.category}</span>
                    <span className="flex items-center gap-1 text-elora-cream/60">
                      <Clock className="w-3 h-3 text-elora-champagne" />
                      {service.durationMinutes} mins
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl text-elora-ivory group-hover:text-elora-champagne-light transition-colors leading-snug">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-[13px] font-sans text-elora-cream/85 leading-[1.6] font-normal line-clamp-2">
                    {service.description}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-elora-champagne/15 space-y-1">
                    {service.benefits.slice(0, 2).map((benefit) => (
                      <div key={benefit} className="flex items-start gap-1.5 text-[11px] text-elora-cream/80">
                        <Check className="w-3 h-3 text-elora-champagne flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-elora-champagne/20 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-elora-taupe-light block">
                      Illustrative Fee
                    </span>
                    <span className="font-serif text-lg text-elora-champagne font-medium">
                      ₹{service.priceInr.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.id)}
                    className="px-3.5 py-2 bg-elora-champagne hover:bg-elora-champagne-light text-elora-noir text-[11px] uppercase tracking-wider font-semibold transition-colors flex items-center gap-1.5 active:scale-95"
                  >
                    <Calendar className="w-3 h-3 text-elora-noir" />
                    <span>Reserve</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
