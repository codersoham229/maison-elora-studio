"use client";

import { useState, useEffect } from "react";
import { SERVICES, STYLISTS, GALLERY_ITEMS } from "@/data/salonData";
import { ServiceCategory } from "@/types/salon";

export type AppointmentStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";
export type InquiryStatus = "New" | "Contacted" | "Converted" | "Archived";

export interface DashboardAppointment {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceId: string;
  serviceName: string;
  stylistId: string;
  stylistName: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  priceInr: number;
  notes?: string;
  createdAt: string;
}

export interface DashboardInquiry {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  stylistName?: string;
  notes?: string;
  status: InquiryStatus;
  submittedAt: string;
}

export interface ManagedServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  priceInr: number;
  durationMinutes: number;
  isAvailable: boolean;
  signature?: boolean;
}

export interface ManagedStylistItem {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  specialties: string[];
  isAvailable: boolean;
  activeClientsToday: number;
}

export interface ManagedGalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  stylistCredit?: string;
}

// Initial realistic seed data for the luxury salon
const INITIAL_APPOINTMENTS: DashboardAppointment[] = [
  {
    id: "EL-101",
    clientName: "Mahira Kapoor",
    clientPhone: "+91 98201 44521",
    clientEmail: "mahira.k@vogue.in",
    serviceId: "french-balayage-couture",
    serviceName: "French Balayage Couture & Glass Gloss",
    stylistId: "aarav-sen",
    stylistName: "Aarav Sen",
    date: "2026-11-29",
    time: "11:00 AM",
    status: "Confirmed",
    priceInr: 9500,
    notes: "Requires subtle ash toner over existing warm balayage ends.",
    createdAt: "2026-11-28T14:20:00Z",
  },
  {
    id: "EL-102",
    clientName: "Devansh Singhania",
    clientPhone: "+91 98450 11289",
    clientEmail: "devansh@singhaniagroup.com",
    serviceId: "mens-executive-grooming",
    serviceName: "Gentleman's Architectural Cut & Scalp Detox",
    stylistId: "marcus-thorne",
    stylistName: "Marcus Thorne",
    date: "2026-11-29",
    time: "02:30 PM",
    status: "Confirmed",
    priceInr: 2400,
    notes: "Executive hot towel ritual and matte finish.",
    createdAt: "2026-11-28T16:10:00Z",
  },
  {
    id: "EL-103",
    clientName: "Shreya Venkataraman",
    clientPhone: "+91 99002 88410",
    clientEmail: "shreya.venkat@architecturaldigest.in",
    serviceId: "caviar-scalp-metamorphosis",
    serviceName: "The Élora Caviar Scalp & Fiber Metamorphosis",
    stylistId: "eleonore-vance",
    stylistName: "Éléonore Vance",
    date: "2026-11-29",
    time: "04:30 PM",
    status: "Pending",
    priceInr: 6800,
    notes: "Client experiencing heat fatigue after Milan fashion week.",
    createdAt: "2026-11-29T08:15:00Z",
  },
  {
    id: "EL-104",
    clientName: "Sunita Reddy",
    clientPhone: "+91 97411 90872",
    clientEmail: "sunita.reddy@apollo.org",
    serviceId: "gold-cellular-radiance-facial",
    serviceName: "24K Gold Cellular Radiance Facial",
    stylistId: "camille-dubois",
    stylistName: "Camille Dubois",
    date: "2026-11-30",
    time: "10:30 AM",
    status: "Confirmed",
    priceInr: 7200,
    notes: "Special event prep for evening awards gala.",
    createdAt: "2026-11-27T11:00:00Z",
  },
  {
    id: "EL-105",
    clientName: "Rhea Chawla",
    clientPhone: "+91 98110 33491",
    clientEmail: "rhea.chawla@gmail.com",
    serviceId: "royal-maharani-bridal-couture",
    serviceName: "The Royal Élora Bridal Masterpiece (Full Suite)",
    stylistId: "priya-nambiar",
    stylistName: "Priya Nambiar",
    date: "2026-12-05",
    time: "09:00 AM",
    status: "Pending",
    priceInr: 28500,
    notes: "Bridal trial and dupatta drapery consultation.",
    createdAt: "2026-11-29T09:30:00Z",
  },
  {
    id: "EL-106",
    clientName: "Karan Malhotra",
    clientPhone: "+91 98200 77112",
    clientEmail: "karan@malhotracapital.com",
    serviceId: "couture-haircut-styling",
    serviceName: "Couture Haircut & Signature Blowout",
    stylistId: "eleonore-vance",
    stylistName: "Éléonore Vance",
    date: "2026-11-28",
    time: "03:00 PM",
    status: "Completed",
    priceInr: 3200,
    notes: "Completed seamlessly. Client rebooked for 6 weeks.",
    createdAt: "2026-11-26T10:00:00Z",
  },
];

const INITIAL_INQUIRIES: DashboardInquiry[] = [
  {
    id: "INQ-201",
    fullName: "Radhika Mehra",
    phoneNumber: "+91 98192 84729",
    email: "radhika.m@gmail.com",
    serviceId: "royal-maharani-bridal-couture",
    serviceName: "The Royal Élora Bridal Masterpiece (Full Suite)",
    preferredDate: "2026-12-14",
    preferredTime: "11:00 AM",
    stylistName: "Priya Nambiar",
    notes: "Wedding on Dec 18th in Bengaluru palace grounds. Need suite for bride and 4 bridesmaids.",
    status: "New",
    submittedAt: "2026-11-29T06:45:00Z",
  },
  {
    id: "INQ-202",
    fullName: "Siddharth Rao",
    phoneNumber: "+91 98451 09283",
    email: "siddharth.rao@techventure.com",
    serviceId: "botanical-scalp-detox-spa",
    serviceName: "Trichology Botanical Scalp Detox Spa",
    preferredDate: "2026-12-01",
    preferredTime: "04:00 PM",
    stylistName: "Marcus Thorne",
    notes: "Persistent dry scalp from continuous flights.",
    status: "Contacted",
    submittedAt: "2026-11-28T18:20:00Z",
  },
  {
    id: "INQ-203",
    fullName: "Alisha D'Souza",
    phoneNumber: "+91 99203 11842",
    email: "alisha@dsouza.design",
    serviceId: "french-balayage-couture",
    serviceName: "French Balayage Couture & Glass Gloss",
    preferredDate: "2026-12-02",
    preferredTime: "01:30 PM",
    stylistName: "Aarav Sen",
    notes: "Would like to transition from dark warm brown to cool bronde.",
    status: "Converted",
    submittedAt: "2026-11-28T11:15:00Z",
  },
];

const STORAGE_KEYS = {
  APPOINTMENTS: "maison_elora_appointments",
  INQUIRIES: "maison_elora_inquiries",
  SERVICES: "maison_elora_services",
  STYLISTS: "maison_elora_stylists",
  GALLERY: "maison_elora_gallery",
};

export function useSalonStore() {
  const [appointments, setAppointments] = useState<DashboardAppointment[]>(INITIAL_APPOINTMENTS);
  const [inquiries, setInquiries] = useState<DashboardInquiry[]>(INITIAL_INQUIRIES);
  const [services, setServices] = useState<ManagedServiceItem[]>(() =>
    SERVICES.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category,
      priceInr: s.priceInr,
      durationMinutes: s.durationMinutes,
      isAvailable: true,
      signature: s.signature,
    }))
  );
  const [stylists, setStylists] = useState<ManagedStylistItem[]>(() =>
    STYLISTS.map((st, i) => ({
      id: st.id,
      name: st.name,
      role: st.role,
      experienceYears: st.experienceYears,
      specialties: st.specialties,
      isAvailable: i !== 4, // 4 available, 1 on leave
      activeClientsToday: [2, 1, 2, 1, 0][i] || 1,
    }))
  );
  const [gallery, setGallery] = useState<ManagedGalleryItem[]>(() =>
    GALLERY_ITEMS.map((g) => ({
      id: g.id,
      title: g.title,
      category: g.category,
      image: g.image,
      stylistCredit: g.stylistCredit,
    }))
  );
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on client
  useEffect(() => {
    try {
      const savedAppts = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
      if (savedAppts) setAppointments(JSON.parse(savedAppts));

      const savedInqs = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      if (savedInqs) setInquiries(JSON.parse(savedInqs));

      const savedServices = localStorage.getItem(STORAGE_KEYS.SERVICES);
      if (savedServices) setServices(JSON.parse(savedServices));

      const savedStylists = localStorage.getItem(STORAGE_KEYS.STYLISTS);
      if (savedStylists) setStylists(JSON.parse(savedStylists));

      const savedGallery = localStorage.getItem(STORAGE_KEYS.GALLERY);
      if (savedGallery) setGallery(JSON.parse(savedGallery));
    } catch {
      // Fallback to memory state
    }
    setIsLoaded(true);
  }, []);

  // Sync to localStorage
  const saveToStorage = (key: string, data: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  };

  // Appointment actions
  const addAppointment = (appt: Omit<DashboardAppointment, "id" | "createdAt">) => {
    const newAppt: DashboardAppointment = {
      ...appt,
      id: `EL-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => {
      const updated = [newAppt, ...prev];
      saveToStorage(STORAGE_KEYS.APPOINTMENTS, updated);
      return updated;
    });
    return newAppt;
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, status } : a));
      saveToStorage(STORAGE_KEYS.APPOINTMENTS, updated);
      return updated;
    });
  };

  const deleteAppointment = (id: string) => {
    setAppointments((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      saveToStorage(STORAGE_KEYS.APPOINTMENTS, updated);
      return updated;
    });
  };

  // Inquiry actions
  const addInquiry = (inq: Omit<DashboardInquiry, "id" | "submittedAt" | "status">) => {
    const newInquiry: DashboardInquiry = {
      ...inq,
      id: `INQ-${Math.floor(200 + Math.random() * 800)}`,
      status: "New",
      submittedAt: new Date().toISOString(),
    };
    setInquiries((prev) => {
      const updated = [newInquiry, ...prev];
      saveToStorage(STORAGE_KEYS.INQUIRIES, updated);
      return updated;
    });
    return newInquiry;
  };

  const updateInquiryStatus = (id: string, status: InquiryStatus) => {
    setInquiries((prev) => {
      const updated = prev.map((inq) => (inq.id === id ? { ...inq, status } : inq));
      saveToStorage(STORAGE_KEYS.INQUIRIES, updated);
      return updated;
    });
  };

  // Service actions
  const updateServicePrice = (id: string, newPrice: number) => {
    setServices((prev) => {
      const updated = prev.map((s) => (s.id === id ? { ...s, priceInr: newPrice } : s));
      saveToStorage(STORAGE_KEYS.SERVICES, updated);
      return updated;
    });
  };

  const toggleServiceAvailability = (id: string) => {
    setServices((prev) => {
      const updated = prev.map((s) => (s.id === id ? { ...s, isAvailable: !s.isAvailable } : s));
      saveToStorage(STORAGE_KEYS.SERVICES, updated);
      return updated;
    });
  };

  // Stylist actions
  const toggleStylistAvailability = (id: string) => {
    setStylists((prev) => {
      const updated = prev.map((st) => (st.id === id ? { ...st, isAvailable: !st.isAvailable } : st));
      saveToStorage(STORAGE_KEYS.STYLISTS, updated);
      return updated;
    });
  };

  // Gallery actions
  const addGalleryItem = (item: Omit<ManagedGalleryItem, "id">) => {
    const newItem: ManagedGalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
    };
    setGallery((prev) => {
      const updated = [newItem, ...prev];
      saveToStorage(STORAGE_KEYS.GALLERY, updated);
      return updated;
    });
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => {
      const updated = prev.filter((g) => g.id !== id);
      saveToStorage(STORAGE_KEYS.GALLERY, updated);
      return updated;
    });
  };

  // Computed metrics
  const totalAppointments = appointments.length;
  const pendingAppointments = appointments.filter((a) => a.status === "Pending").length;
  const confirmedAppointments = appointments.filter((a) => a.status === "Confirmed").length;
  const totalInquiries = inquiries.length;
  const newInquiries = inquiries.filter((i) => i.status === "New").length;
  const activeStylistsCount = stylists.filter((s) => s.isAvailable).length;
  const estimatedRevenue = appointments
    .filter((a) => a.status === "Confirmed" || a.status === "Completed")
    .reduce((sum, a) => sum + a.priceInr, 0);

  return {
    isLoaded,
    appointments,
    addAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    inquiries,
    addInquiry,
    updateInquiryStatus,
    services,
    updateServicePrice,
    toggleServiceAvailability,
    stylists,
    toggleStylistAvailability,
    gallery,
    addGalleryItem,
    deleteGalleryItem,
    metrics: {
      totalAppointments,
      pendingAppointments,
      confirmedAppointments,
      totalInquiries,
      newInquiries,
      activeStylistsCount,
      estimatedRevenue,
    },
  };
}
