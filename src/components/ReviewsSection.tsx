import { TESTIMONIALS } from "@/data/salonData";
import { Star, Sparkles, ShieldCheck, Quote } from "lucide-react";

export default function ReviewsSection() {
  return (
    <section className="py-14 sm:py-20 bg-elora-ivory-light relative overflow-hidden border-t border-elora-champagne/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-elora-champagne-dark font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guest Impressions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-elora-noir font-light tracking-tight">
            Client <span className="italic font-normal text-elora-brown">Acclaim</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-elora-taupe font-light leading-relaxed">
            Reflections from clients who value discretion, exceptional technique, and restorative personal luxury.
          </p>

          {/* Mandatory Label for Illustrative Demo Content */}
          <div className="inline-flex items-center gap-2 mt-4 px-3.5 py-1 bg-elora-cream/60 border border-elora-champagne/40 rounded-full text-[10px] text-elora-brown font-medium">
            <ShieldCheck className="w-3 h-3 text-elora-champagne-dark" />
            <span>Customer reviews below are labelled as illustrative demo content</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-elora-champagne/30 p-6 sm:p-7 shadow-luxury flex flex-col justify-between relative group hover:border-elora-champagne transition-all duration-300"
            >
              <Quote className="absolute top-5 right-5 w-8 h-8 text-elora-champagne/15 pointer-events-none" />

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 mb-3" aria-label="5 out of 5 stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-elora-champagne text-elora-champagne"
                    />
                  ))}
                  <span className="text-[10px] text-elora-taupe ml-1.5 font-mono">5.0</span>
                </div>

                {/* Service Tag */}
                <span className="inline-block text-[9px] uppercase tracking-wider text-elora-champagne-dark font-semibold bg-elora-ivory px-2 py-0.5 mb-3 border border-elora-champagne/20">
                  {item.service}
                </span>

                {/* Review Text */}
                <blockquote className="font-serif text-sm sm:text-base text-elora-brown-dark leading-relaxed italic">
                  &ldquo;{item.review}&rdquo;
                </blockquote>
              </div>

              {/* Author Info & Demo Label */}
              <div className="mt-6 pt-4 border-t border-elora-champagne/15 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-sm text-elora-noir font-medium">
                    {item.author}
                  </h4>
                  <p className="text-[11px] text-elora-taupe">{item.title}</p>
                </div>

                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-wider text-elora-champagne-dark font-medium block">
                    Illustrative Demo
                  </span>
                  <span className="text-[9px] text-elora-taupe/70 font-mono block">
                    {item.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
