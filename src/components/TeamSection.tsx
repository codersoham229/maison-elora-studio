import Image from "next/image";
import { STYLISTS } from "@/data/salonData";
import { Sparkles, Award, Calendar } from "lucide-react";

interface TeamSectionProps {
  onOpenBooking: () => void;
}

export default function TeamSection({ onOpenBooking }: TeamSectionProps) {
  return (
    <section id="team" className="py-14 sm:py-20 bg-elora-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-elora-champagne-dark font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Artisans</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-elora-noir font-light tracking-tight">
            The Atelier <span className="italic font-normal text-elora-brown">Team</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-elora-taupe font-light leading-relaxed">
            Our international collective brings decades of editorial runway, Parisian academies, and Mayfair salon craft to every bespoke appointment.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {STYLISTS.map((stylist) => (
            <div
              key={stylist.id}
              className="bg-white border border-elora-champagne/30 hover:border-elora-champagne shadow-luxury hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {/* Stylist Portrait */}
                <div className="relative aspect-[4/5] overflow-hidden bg-elora-cream">
                  <Image
                    src={stylist.image}
                    alt={stylist.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-elora-noir/70 via-transparent to-transparent" />

                  {/* Experience Badge */}
                  <span className="absolute bottom-3 left-3 bg-elora-ivory/95 backdrop-blur-sm text-elora-noir text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 border border-elora-champagne/30">
                    {stylist.experienceYears}+ Years
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="text-[9px] uppercase tracking-widest text-elora-champagne-dark font-semibold mb-0.5">
                    {stylist.role}
                  </div>

                  <h3 className="font-serif text-xl text-elora-noir group-hover:text-elora-brown transition-colors">
                    {stylist.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-[11px] text-elora-taupe mt-1 mb-2.5">
                    <Award className="w-3.5 h-3.5 text-elora-champagne-dark flex-shrink-0" />
                    <span className="truncate">{stylist.education}</span>
                  </div>

                  <p className="text-xs text-elora-brown leading-relaxed font-light line-clamp-3">
                    {stylist.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="mt-3 pt-3 border-t border-elora-champagne/20">
                    <div className="flex flex-wrap gap-1">
                      {stylist.specialties.slice(0, 3).map((spec) => (
                        <span
                          key={spec}
                          className="px-2 py-0.5 bg-elora-cream/50 text-[10px] text-elora-brown border border-elora-champagne/25"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0 mt-1">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full py-2 border border-elora-noir text-elora-noir hover:bg-elora-noir hover:text-elora-ivory text-xs uppercase tracking-widest font-semibold transition-all duration-200 flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-3 h-3 text-elora-champagne-dark" />
                  <span>Reserve with {stylist.name.split(" ")[0]}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
