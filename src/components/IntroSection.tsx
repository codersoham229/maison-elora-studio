import Image from "next/image";
import { SALON_INFO } from "@/data/salonData";
import { Sparkles, Check, ArrowRight } from "lucide-react";

interface IntroSectionProps {
  onOpenBooking: () => void;
}

export default function IntroSection({ onOpenBooking }: IntroSectionProps) {
  return (
    <section id="about" className="py-14 sm:py-20 bg-elora-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Visual Collage (Editorial Layout) */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 w-4/5 sm:w-3/4 aspect-[4/5] shadow-luxury border border-elora-champagne/30 overflow-hidden bg-elora-cream">
              <Image
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80"
                alt="Master stylist at Maison Élora"
                fill
                sizes="(max-width: 768px) 80vw, 40vw"
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Overlapping Secondary Image */}
            <div className="absolute -bottom-6 -right-2 sm:right-4 w-3/5 aspect-square shadow-luxury-dark border-4 border-elora-ivory z-20 overflow-hidden bg-elora-cream">
              <Image
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
                alt="Maison Élora Studio Styling Sanctuary"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Editorial Badge */}
            <div className="absolute -top-3 -left-3 sm:top-4 sm:left-4 z-30 bg-elora-noir text-elora-cream p-3 sm:p-4 shadow-luxury border border-elora-champagne/30 max-w-[170px]">
              <span className="font-serif text-xl sm:text-2xl text-elora-champagne block">Est. 2018</span>
              <span className="text-[9px] uppercase tracking-widest text-elora-taupe-light block mt-0.5">
                Bespoke Coiffure Atelier
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Philosophy & Story */}
          <div className="lg:col-span-6 space-y-5 lg:pl-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-elora-champagne-dark font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Maison Élora Atelier</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl text-elora-noir font-light tracking-tight mt-2 leading-[1.18]">
                A Sanctuary Where Time Slows and Beauty is <span className="italic">Elevated</span>.
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-elora-brown leading-relaxed font-light">
              Maison Élora was conceived as a departure from rushed, formulaic salons. Located on tranquil Galleria Boulevard in Indiranagar, our atelier offers an intimate haven designed for bespoke consultation and sensory calm.
            </p>

            <blockquote className="border-l-2 border-elora-champagne pl-4 italic text-xs sm:text-sm text-elora-brown-dark font-serif my-3">
              &ldquo;{SALON_INFO.founderQuote}&rdquo;
              <cite className="block not-italic font-sans text-[11px] text-elora-taupe uppercase tracking-wider mt-1.5">
                — Éléonore Vance, Founder & Creative Director
              </cite>
            </blockquote>

            {/* Distinctive Amenities Grid */}
            <div className="pt-1">
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-elora-noir font-semibold mb-2.5">
                The Sanctuary Standard
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-elora-brown">
                {SALON_INFO.amenities.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-elora-champagne/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-2 h-2 text-elora-champagne-dark" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 bg-elora-noir text-elora-ivory text-xs uppercase tracking-[0.18em] font-semibold hover:bg-elora-brown transition-colors shadow-sm"
              >
                Schedule Private Consultation
              </button>
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-elora-brown font-semibold hover:text-elora-champagne-dark group transition-colors"
              >
                <span>View Treatment Menu</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
