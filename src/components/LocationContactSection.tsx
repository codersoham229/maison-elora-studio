"use client";

import { SALON_INFO } from "@/data/salonData";
import {
  MapPin,
  Clock,
  Phone,
  MessageSquare,
  Sparkles,
  ExternalLink,
  Calendar,
  ShieldCheck,
  Check,
} from "lucide-react";

interface LocationContactSectionProps {
  onOpenBooking: () => void;
}

export default function LocationContactSection({ onOpenBooking }: LocationContactSectionProps) {
  return (
    <section id="location" className="py-14 sm:py-20 bg-elora-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-elora-champagne-dark font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Indiranagar Sanctuary</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-elora-noir font-light tracking-tight">
            Location, Hours & <span className="italic font-normal text-elora-brown">Inquiries</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-elora-taupe font-light leading-relaxed">
            Conveniently nestled along the tree-lined avenues of Indiranagar. Valet parking and private consultation lounges available.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Address, Hours, Contact touchpoints (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Atelier Address Card */}
            <div className="bg-white border border-elora-champagne/30 p-6 sm:p-7 shadow-luxury space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-elora-cream/50 flex items-center justify-center flex-shrink-0 text-elora-champagne-dark border border-elora-champagne/30">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-elora-noir font-medium">Studio Address</h3>
                  <address className="not-italic text-xs text-elora-brown mt-1.5 leading-relaxed">
                    {SALON_INFO.address.line1}, {SALON_INFO.address.line2}
                    <br />
                    {SALON_INFO.address.city}, {SALON_INFO.address.state} — {SALON_INFO.address.pincode}
                  </address>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-elora-champagne-dark hover:text-elora-brown font-semibold mt-2.5 group"
                  >
                    <span>View Demo Location in Google Maps</span>
                    <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="pt-4 border-t border-elora-champagne/15 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-elora-cream/50 flex items-center justify-center flex-shrink-0 text-elora-champagne-dark border border-elora-champagne/30">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="w-full">
                  <h3 className="font-serif text-lg text-elora-noir font-medium">Hours of Sanctuary</h3>
                  <div className="mt-2 space-y-1.5 text-xs">
                    {SALON_INFO.hours.map((h) => (
                      <div key={h.days} className="flex justify-between border-b border-elora-champagne/10 pb-1">
                        <span className="text-elora-brown font-medium">{h.days}</span>
                        <span className="text-elora-taupe">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Touchpoints (WhatsApp, Call, Email) */}
              <div className="pt-4 border-t border-elora-champagne/15 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="flex items-center gap-2.5 p-2.5 bg-elora-ivory hover:bg-elora-cream border border-elora-champagne/25 text-xs text-elora-noir transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-elora-champagne-dark" />
                  <span>{SALON_INFO.phone}</span>
                </a>

                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-2.5 bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-200 text-xs text-emerald-950 transition-colors font-medium"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="relative aspect-[21/9] w-full bg-elora-cream border border-elora-champagne/30 overflow-hidden shadow-luxury">
              <iframe
                title="Maison Élora Studio Location Map"
                src="https://maps.google.com/maps?q=Indiranagar%20Bengaluru%20Karnataka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter grayscale contrast-125 opacity-90 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
              <div className="absolute bottom-2 left-2 bg-elora-noir/90 backdrop-blur-sm text-elora-cream px-2.5 py-1 text-[9px] uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-elora-champagne" />
                <span>Indiranagar, Bengaluru</span>
              </div>
            </div>
          </div>

          {/* Right Column: Reservation & Private Inquiry Card (6 cols) */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-elora-champagne/30 p-6 sm:p-8 shadow-luxury flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-elora-champagne-dark font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Appointment Reservations</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-elora-noir mt-1">
                  Reserve Your Atelier Experience
                </h3>
                <p className="text-xs text-elora-taupe mt-2 leading-relaxed">
                  We schedule private appointments to preserve client privacy and provide thorough consultation. To book your tailored haircut, French balayage, or bridal ritual, click below to launch our online reservation request.
                </p>

                {/* VIP Perks */}
                <div className="mt-5 space-y-2 border-y border-elora-champagne/15 py-4">
                  <span className="text-[10px] uppercase tracking-widest text-elora-brown font-semibold block mb-2">
                    Included with Every Appointment:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-elora-brown">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-elora-champagne-dark" />
                      <span>3D Scalp Diagnostic</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-elora-champagne-dark" />
                      <span>Complimentary Valet</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-elora-champagne-dark" />
                      <span>Private Wash Basin Lounge</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-elora-champagne-dark" />
                      <span>Single-Origin Coffee Bar</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-elora-cream/40 border border-elora-champagne/20 text-[10px] text-elora-taupe leading-relaxed">
                  <div className="flex items-start gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-elora-champagne-dark flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Demonstration Note:</strong> All appointments and service pricing on this website are illustrative demo submissions for the Smritora portfolio showcase.
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-elora-champagne/15 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full sm:flex-1 py-3.5 bg-elora-noir hover:bg-elora-brown text-elora-ivory text-xs uppercase tracking-[0.2em] font-semibold transition-all flex items-center justify-center gap-2 shadow-sm active:scale-98"
                >
                  <Calendar className="w-4 h-4 text-elora-champagne" />
                  <span>Open Reservation Form</span>
                </button>

                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
