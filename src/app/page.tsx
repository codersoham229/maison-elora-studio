"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import SignatureTreatments from "@/components/SignatureTreatments";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import LocationContactSection from "@/components/LocationContactSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import AppointmentModal from "@/components/AppointmentModal";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-elora-ivory text-elora-noir selection:bg-elora-champagne selection:text-elora-noir">
      {/* Sticky Luxury Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Page Flow */}
      <main className="flex-grow">
        {/* Visual Hero */}
        <HeroSection onOpenBooking={handleOpenBooking} />

        {/* Brand Introduction & Philosophy */}
        <IntroSection onOpenBooking={handleOpenBooking} />

        {/* Signature Treatments Showcase */}
        <SignatureTreatments onOpenBooking={handleOpenBooking} />

        {/* Comprehensive Services & Pricing */}
        <ServicesSection onOpenBooking={handleOpenBooking} />

        {/* Master Stylist Team Showcase */}
        <TeamSection onOpenBooking={handleOpenBooking} />

        {/* Responsive Gallery with Lightbox Modal */}
        <GallerySection />

        {/* Customer Reviews & Acclaim (Illustrative Demo) */}
        <ReviewsSection />

        {/* Sanctuary Location, Hours & Direct Inquiries */}
        <LocationContactSection onOpenBooking={handleOpenBooking} />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Floating Single WhatsApp Action Button */}
      <FloatingActions />

      {/* Appointment Reservation Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        preselectedServiceId={selectedServiceId}
      />
    </div>
  );
}
