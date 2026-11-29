"use client";

import { useState, useEffect, useId } from "react";
import { SERVICES, STYLISTS, SALON_INFO } from "@/data/salonData";
import { X, Calendar, Clock, User, Phone, Mail, CheckCircle2, AlertCircle, MessageSquare, Sparkles, Send } from "lucide-react";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

interface FormState {
  fullName: string;
  phoneNumber: string;
  email: string;
  serviceId: string;
  stylistId: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  serviceId?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export default function AppointmentModal({
  isOpen,
  onClose,
  preselectedServiceId,
}: AppointmentModalProps) {
  const titleId = useId();
  const descId = useId();

  const [form, setForm] = useState<FormState>({
    fullName: "",
    phoneNumber: "",
    email: "",
    serviceId: preselectedServiceId || SERVICES[0]?.id || "",
    stylistId: "any",
    preferredDate: "",
    preferredTime: "11:00",
    notes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  // Sync preselectedServiceId when opening
  useEffect(() => {
    if (preselectedServiceId) {
      setForm((prev) => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll on mobile and desktop when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    // Phone validation: Indian / International phone numbers, at least 9-10 digits
    const phoneClean = form.phoneNumber.replace(/[^\d+]/g, "");
    if (!phoneClean || phoneClean.length < 10) {
      newErrors.phoneNumber = "Please enter a valid 10-digit phone number.";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.serviceId) {
      newErrors.serviceId = "Please select a service from our menu.";
    }

    if (!form.preferredDate) {
      newErrors.preferredDate = "Please choose your preferred appointment date.";
    } else {
      const selected = new Date(form.preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        newErrors.preferredDate = "Date cannot be in the past.";
      }
    }

    if (!form.preferredTime) {
      newErrors.preferredTime = "Please select your preferred time slot.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Save to shared salon store
    try {
      const selectedSvc = SERVICES.find((s) => s.id === form.serviceId);
      const selectedSty = STYLISTS.find((st) => st.id === form.stylistId);

      const existingInquiries = JSON.parse(localStorage.getItem("maison_elora_inquiries") || "[]");
      const newInquiry = {
        id: `INQ-${Math.floor(200 + Math.random() * 800)}`,
        fullName: form.fullName,
        phoneNumber: form.phoneNumber,
        email: form.email,
        serviceId: form.serviceId,
        serviceName: selectedSvc?.name || "Bespoke Service",
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        stylistName: selectedSty ? selectedSty.name : "First Available Master Stylist",
        notes: form.notes,
        status: "New",
        submittedAt: new Date().toISOString(),
      };
      localStorage.setItem("maison_elora_inquiries", JSON.stringify([newInquiry, ...existingInquiries]));

      // Also create pending appointment
      const existingAppts = JSON.parse(localStorage.getItem("maison_elora_appointments") || "[]");
      const newAppt = {
        id: `EL-${Math.floor(100 + Math.random() * 900)}`,
        clientName: form.fullName,
        clientPhone: form.phoneNumber,
        clientEmail: form.email,
        serviceId: form.serviceId,
        serviceName: selectedSvc?.name || "Bespoke Service",
        stylistId: form.stylistId,
        stylistName: selectedSty ? selectedSty.name : "First Available Master Stylist",
        date: form.preferredDate,
        time: form.preferredTime,
        status: "Pending",
        priceInr: selectedSvc?.priceInr || 3200,
        notes: form.notes,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("maison_elora_appointments", JSON.stringify([newAppt, ...existingAppts]));
    } catch {
      // Ignore if localStorage unavailable
    }

    // Simulate luxury concierge processing
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...form });
    }, 700);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm({
      fullName: "",
      phoneNumber: "",
      email: "",
      serviceId: SERVICES[0]?.id || "",
      stylistId: "any",
      preferredDate: "",
      preferredTime: "11:00",
      notes: "",
    });
    setErrors({});
  };

  const selectedService = SERVICES.find((s) => s.id === (submittedData ? submittedData.serviceId : form.serviceId));
  const selectedStylist = STYLISTS.find((st) => st.id === (submittedData ? submittedData.stylistId : form.stylistId));

  // Minimum date today
  const todayStr = new Date().toISOString().split("T")[0];

  const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:30 PM",
    "02:30 PM",
    "04:00 PM",
    "05:30 PM",
    "06:30 PM",
  ];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-elora-noir/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 text-center">
        <div className="relative w-full max-w-2xl bg-elora-ivory border border-elora-champagne/40 shadow-2xl p-6 sm:p-10 text-left my-8 transform transition-all">
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-elora-noir/70 hover:text-elora-noir hover:bg-elora-cream/50 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-elora-champagne"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {!submittedData ? (
            <>
              {/* Header */}
              <div className="border-b border-elora-champagne/20 pb-5 mb-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-elora-champagne-dark font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Private Consultation & Inquiry</span>
                </div>
                <h2 id={titleId} className="font-serif text-2xl sm:text-3xl text-elora-noir mt-1">
                  Reserve Your Atelier Experience
                </h2>
                <p id={descId} className="text-xs text-elora-taupe mt-1 leading-relaxed">
                  Submit your preferred date and treatment. Our concierge team will connect directly via phone or WhatsApp to finalize your consultation time.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Full Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-elora-taupe pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Radhika Sharma"
                        className={`w-full pl-9 pr-3 py-2.5 bg-white border text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne transition-colors ${
                          errors.fullName ? "border-red-500 bg-red-50/20" : "border-elora-champagne/30"
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-elora-taupe pointer-events-none" />
                      <input
                        type="tel"
                        required
                        value={form.phoneNumber}
                        onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                        placeholder="+91 98765 43210"
                        className={`w-full pl-9 pr-3 py-2.5 bg-white border text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne transition-colors ${
                          errors.phoneNumber ? "border-red-500 bg-red-50/20" : "border-elora-champagne/30"
                        }`}
                      />
                    </div>
                    {errors.phoneNumber && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                    Email Address <span className="text-red-700">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-elora-taupe pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="radhika@example.com"
                      className={`w-full pl-9 pr-3 py-2.5 bg-white border text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne transition-colors ${
                        errors.email ? "border-red-500 bg-red-50/20" : "border-elora-champagne/30"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Service Selection & Stylist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                      Desired Service <span className="text-red-700">*</span>
                    </label>
                    <select
                      value={form.serviceId}
                      onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-elora-champagne/30 text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} (₹{s.priceInr.toLocaleString("en-IN")})
                        </option>
                      ))}
                    </select>
                    {selectedService && (
                      <p className="text-[10px] text-elora-taupe mt-1 italic">
                        {selectedService.category} • ~{selectedService.durationMinutes} mins
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                      Preferred Stylist <span className="text-elora-taupe font-normal">(Optional)</span>
                    </label>
                    <select
                      value={form.stylistId}
                      onChange={(e) => setForm({ ...form, stylistId: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-elora-champagne/30 text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne"
                    >
                      <option value="any">Any Available Master Stylist</option>
                      {STYLISTS.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.name} — {st.role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Preferred Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                      Preferred Date <span className="text-red-700">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-elora-taupe pointer-events-none" />
                      <input
                        type="date"
                        min={todayStr}
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2 bg-white border text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne ${
                          errors.preferredDate ? "border-red-500 bg-red-50/20" : "border-elora-champagne/30"
                        }`}
                      />
                    </div>
                    {errors.preferredDate && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                      Preferred Time Slot <span className="text-red-700">*</span>
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 w-4 h-4 text-elora-taupe pointer-events-none" />
                      <select
                        value={form.preferredTime}
                        onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-elora-champagne/30 text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne"
                      >
                        {timeSlots.map((ts) => (
                          <option key={ts} value={ts}>
                            {ts}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Additional Message / Hair Notes */}
                <div>
                  <label className="block text-xs uppercase tracking-editorial text-elora-brown font-semibold mb-1.5">
                    Consultation Notes / Hair History <span className="text-elora-taupe font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Tell us about your hair length, prior color/chemical history, allergies, or wedding date..."
                    className="w-full px-3 py-2.5 bg-white border border-elora-champagne/30 text-xs text-elora-noir focus:outline-none focus:ring-1 focus:ring-elora-champagne resize-none"
                  />
                </div>

                {/* Demo Notice Disclaimer */}
                <div className="p-3 bg-elora-cream/40 border border-elora-champagne/25 text-[11px] text-elora-taupe leading-relaxed">
                  <p>
                    <strong className="text-elora-brown">Notice:</strong> This inquiry form is a fully interactive demonstration for the Maison Élora showcase. Submissions will simulate an inquiry confirmation without charging fees or recording real salon bookings.
                  </p>
                </div>

                {/* Submit button */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <a
                    href={SALON_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-800 hover:text-emerald-950 flex items-center gap-1.5 font-medium underline"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Prefer direct WhatsApp reservation?</span>
                  </a>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3 bg-elora-noir text-elora-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-elora-brown transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-elora-champagne border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-elora-champagne" />
                        <span>Submit Atelier Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          ) : (
            /* Success State */
            <div className="py-6 text-center space-y-6 animate-fade-in">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-widest text-elora-champagne-dark font-medium block">
                  Inquiry Transmitted Successfully
                </span>
                <h3 className="font-serif text-3xl text-elora-noir mt-1">
                  Thank You, {submittedData.fullName}
                </h3>
                <p className="text-xs text-elora-taupe max-w-md mx-auto mt-2 leading-relaxed">
                  Your appointment inquiry has been received by our concierge desk. We will contact you at{" "}
                  <strong className="text-elora-noir">{submittedData.phoneNumber}</strong> to confirm scheduling and answer any pre-treatment questions.
                </p>
              </div>

              {/* Inquiry Summary Card */}
              <div className="bg-white border border-elora-champagne/30 p-5 text-left text-xs space-y-2.5 max-w-md mx-auto shadow-sm">
                <div className="font-serif text-base text-elora-noir border-b border-elora-champagne/15 pb-2 font-medium">
                  Atelier Consultation Summary
                </div>
                <div className="flex justify-between">
                  <span className="text-elora-taupe">Service:</span>
                  <span className="font-medium text-elora-noir">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-elora-taupe">Est. Price:</span>
                  <span className="font-medium text-elora-champagne-dark">
                    ₹{selectedService?.priceInr.toLocaleString("en-IN")} (Illustrative Demo)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-elora-taupe">Preferred Stylist:</span>
                  <span className="font-medium text-elora-noir">
                    {selectedStylist ? selectedStylist.name : "First Available Master Stylist"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-elora-taupe">Requested Slot:</span>
                  <span className="font-medium text-elora-noir">
                    {submittedData.preferredDate} at {submittedData.preferredTime}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${SALON_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hello Maison Élora, I submitted an appointment inquiry for ${selectedService?.name} on ${submittedData.preferredDate} at ${submittedData.preferredTime}. Name: ${submittedData.fullName}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send to WhatsApp Concierge</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-2.5 border border-elora-champagne text-elora-noir text-xs uppercase tracking-wider hover:bg-elora-cream/40 transition-colors"
                >
                  Submit Another Inquiry
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 bg-elora-noir text-elora-ivory text-xs uppercase tracking-wider hover:bg-elora-brown transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
