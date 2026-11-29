export type ServiceCategory =
  | "Haircuts and styling"
  | "Hair colouring"
  | "Hair treatments"
  | "Skin and facial treatments"
  | "Bridal and occasion styling"
  | "Nail care";

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  priceInr: number;
  durationMinutes: number;
  description: string;
  benefits: string[];
  signature?: boolean;
  image: string;
  badge?: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  bio: string;
  specialties: string[];
  education: string;
  image: string;
  quote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "All" | "Hair" | "Color" | "Facial & Skin" | "Bridal" | "Studio Sanctuary";
  image: string;
  description: string;
  stylistCredit?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  title: string;
  rating: number;
  service: string;
  review: string;
  date: string;
  isIllustrativeDemo: true;
}

export interface AppointmentInquiry {
  fullName: string;
  phoneNumber: string;
  email: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  preferredStylist?: string;
  notes?: string;
}
