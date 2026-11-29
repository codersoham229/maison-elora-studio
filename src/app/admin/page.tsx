"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  useSalonStore,
  AppointmentStatus,
  InquiryStatus,
} from "@/data/salonStore";
import { SERVICE_CATEGORIES } from "@/data/salonData";
import {
  LayoutDashboard,
  Calendar,
  MessageSquare,
  Scissors,
  Users,
  Image as ImageIcon,
  Settings,
  ArrowUpRight,
  Plus,
  Search,
  Phone,
  CheckCircle2,
  Menu,
  X,
  Sparkles,
  DollarSign,
  TrendingUp,
  ChevronRight,
  ExternalLink,
  Edit2,
  Trash2,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "appointments"
  | "inquiries"
  | "services"
  | "team"
  | "gallery"
  | "settings";

export default function AdminDashboardPage() {
  const store = useSalonStore();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter states
  const [appointmentFilter, setAppointmentFilter] = useState<string>("All");
  const [appointmentSearch, setAppointmentSearch] = useState<string>("");
  const [inquiryFilter, setInquiryFilter] = useState<string>("All");
  const [inquirySearch, setInquirySearch] = useState<string>("");
  const [serviceCategoryFilter, setServiceCategoryFilter] = useState<string>("All");

  // Modal states
  const [newApptModalOpen, setNewApptModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editPriceValue, setEditPriceValue] = useState<number>(0);
  const [newGalleryModalOpen, setNewGalleryModalOpen] = useState(false);

  // New appointment form state
  const [newApptForm, setNewApptForm] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    serviceId: store.services[0]?.id || "",
    stylistId: store.stylists[0]?.id || "",
    date: new Date().toISOString().split("T")[0],
    time: "11:00 AM",
    notes: "",
  });

  // New gallery form state
  const [newGalleryForm, setNewGalleryForm] = useState({
    title: "",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    stylistCredit: "Éléonore Vance",
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Filtered Appointments
  const filteredAppointments = useMemo(() => {
    return store.appointments.filter((a) => {
      const matchesStatus =
        appointmentFilter === "All" || a.status === appointmentFilter;
      const matchesSearch =
        appointmentSearch.trim() === "" ||
        a.clientName.toLowerCase().includes(appointmentSearch.toLowerCase()) ||
        a.clientPhone.includes(appointmentSearch) ||
        a.serviceName.toLowerCase().includes(appointmentSearch.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [store.appointments, appointmentFilter, appointmentSearch]);

  // Filtered Inquiries
  const filteredInquiries = useMemo(() => {
    return store.inquiries.filter((inq) => {
      const matchesStatus =
        inquiryFilter === "All" || inq.status === inquiryFilter;
      const matchesSearch =
        inquirySearch.trim() === "" ||
        inq.fullName.toLowerCase().includes(inquirySearch.toLowerCase()) ||
        inq.phoneNumber.includes(inquirySearch) ||
        inq.serviceName.toLowerCase().includes(inquirySearch.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [store.inquiries, inquiryFilter, inquirySearch]);

  // Filtered Services
  const filteredServices = useMemo(() => {
    return store.services.filter((s) => {
      return (
        serviceCategoryFilter === "All" || s.category === serviceCategoryFilter
      );
    });
  }, [store.services, serviceCategoryFilter]);

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApptForm.clientName || !newApptForm.clientPhone) return;

    const svc = store.services.find((s) => s.id === newApptForm.serviceId);
    const sty = store.stylists.find((st) => st.id === newApptForm.stylistId);

    store.addAppointment({
      clientName: newApptForm.clientName,
      clientPhone: newApptForm.clientPhone,
      clientEmail: newApptForm.clientEmail || "client@example.com",
      serviceId: newApptForm.serviceId,
      serviceName: svc?.name || "Bespoke Styling",
      stylistId: newApptForm.stylistId,
      stylistName: sty?.name || "Éléonore Vance",
      date: newApptForm.date,
      time: newApptForm.time,
      status: "Confirmed",
      priceInr: svc?.priceInr || 3200,
      notes: newApptForm.notes,
    });

    setNewApptModalOpen(false);
    setNewApptForm({
      clientName: "",
      clientPhone: "",
      clientEmail: "",
      serviceId: store.services[0]?.id || "",
      stylistId: store.stylists[0]?.id || "",
      date: new Date().toISOString().split("T")[0],
      time: "11:00 AM",
      notes: "",
    });
    showToast("New appointment booked successfully.");
  };

  const handleSavePrice = (serviceId: string) => {
    if (editPriceValue > 0) {
      store.updateServicePrice(serviceId, editPriceValue);
      setEditingServiceId(null);
      showToast("Service pricing updated.");
    }
  };

  const handleCreateGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryForm.title) return;

    store.addGalleryItem({
      title: newGalleryForm.title,
      category: newGalleryForm.category,
      image: newGalleryForm.image,
      stylistCredit: newGalleryForm.stylistCredit,
    });
    setNewGalleryModalOpen(false);
    setNewGalleryForm({
      title: "",
      category: "Hair",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
      stylistCredit: "Éléonore Vance",
    });
    showToast("Gallery work added to portfolio.");
  };

  // Navigation Items
  const navGroups = [
    {
      group: "Operations",
      items: [
        {
          id: "overview",
          label: "Atelier Overview",
          icon: LayoutDashboard,
          badge: null,
        },
        {
          id: "appointments",
          label: "Appointments",
          icon: Calendar,
          badge: store.metrics.pendingAppointments > 0 ? `${store.metrics.pendingAppointments} pending` : null,
        },
        {
          id: "inquiries",
          label: "Customer Inquiries",
          icon: MessageSquare,
          badge: store.metrics.newInquiries > 0 ? `${store.metrics.newInquiries} new` : null,
        },
      ],
    },
    {
      group: "Catalog & Atelier",
      items: [
        {
          id: "services",
          label: "Services & Pricing",
          icon: Scissors,
          badge: `${store.services.length}`,
        },
        {
          id: "team",
          label: "Stylists & Artisans",
          icon: Users,
          badge: `${store.metrics.activeStylistsCount}/${store.stylists.length}`,
        },
        {
          id: "gallery",
          label: "Portfolio Gallery",
          icon: ImageIcon,
          badge: `${store.gallery.length}`,
        },
      ],
    },
    {
      group: "Configuration",
      items: [
        {
          id: "settings",
          label: "Studio Settings",
          icon: Settings,
          badge: null,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-elora-noir flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-elora-noir text-elora-cream px-4 py-3 shadow-2xl border border-elora-champagne/40 flex items-center gap-2.5 text-xs animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Mobile Bar */}
      <header className="lg:hidden bg-elora-noir text-elora-cream px-4 py-3 flex items-center justify-between border-b border-elora-champagne/20 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 text-elora-champagne hover:text-white"
            aria-label="Open sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div>
            <span className="font-serif text-lg tracking-wider text-elora-ivory uppercase">
              Maison Élora
            </span>
            <span className="text-[9px] uppercase tracking-widest text-elora-champagne block -mt-1">
              Admin Suite
            </span>
          </div>
        </div>
        <Link
          href="/"
          className="text-xs text-elora-champagne hover:underline flex items-center gap-1 uppercase tracking-wider"
        >
          <span>Live Site</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Backdrop for Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-elora-noir/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar Navigation */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-elora-noir text-elora-ivory/90 flex flex-col justify-between border-r border-elora-champagne/20 transition-transform duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div>
            {/* Brand Logo Header */}
            <div className="p-6 border-b border-elora-champagne/15 flex items-center justify-between">
              <div>
                <span className="font-serif text-2xl tracking-[0.16em] uppercase text-elora-ivory block">
                  Maison Élora
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-elora-champagne font-mono block mt-0.5">
                  Studio Atelier Portal
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-elora-cream/70 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Studio Live Status Indicator */}
            <div className="px-6 py-3.5 bg-elora-noir-card/60 border-b border-elora-champagne/10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-elora-cream/90 text-[11px] font-medium">Studio Live & Open</span>
              </div>
              <span className="text-[10px] text-elora-taupe-light font-mono">10:00 - 20:00</span>
            </div>

            {/* Grouped Sidebar Nav */}
            <nav className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-280px)]">
              {navGroups.map((group) => (
                <div key={group.group}>
                  <h3 className="px-3 text-[10px] uppercase tracking-[0.25em] text-elora-champagne/70 font-semibold mb-2">
                    {group.group}
                  </h3>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveTab(item.id as AdminTab);
                            setSidebarOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-medium rounded-none transition-all duration-150 ${
                            isActive
                              ? "bg-elora-champagne text-elora-noir font-semibold shadow-sm"
                              : "text-elora-cream/75 hover:bg-white/5 hover:text-elora-ivory"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className={`w-4 h-4 ${isActive ? "text-elora-noir" : "text-elora-champagne"}`} />
                            <span className="tracking-wide">{item.label}</span>
                          </div>
                          {item.badge && (
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                                isActive
                                  ? "bg-elora-noir text-elora-champagne"
                                  : "bg-white/10 text-elora-cream/90"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          {/* Sidebar Bottom: User & Return to Site */}
          <div className="p-4 border-t border-elora-champagne/15 space-y-3">
            <Link
              href="/"
              className="w-full py-2.5 px-3 bg-white/5 hover:bg-white/10 text-elora-cream text-xs flex items-center justify-between border border-elora-champagne/20 transition-colors"
            >
              <div className="flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5 text-elora-champagne" />
                <span>View Public Website</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-elora-taupe-light" />
            </Link>

            <div className="px-3 py-2 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-elora-champagne/20 border border-elora-champagne/40 flex items-center justify-center text-xs font-serif text-elora-champagne">
                EV
              </div>
              <div>
                <p className="text-xs font-medium text-elora-ivory">Éléonore Vance</p>
                <p className="text-[10px] text-elora-taupe-light">Studio Director</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-10 max-h-screen">
          {/* Top Action Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-elora-champagne/20">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-elora-champagne-dark font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Maison Élora Studio Atelier Management</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-elora-noir mt-1 capitalize">
                {activeTab === "overview" && "Atelier Executive Overview"}
                {activeTab === "appointments" && "Appointment Schedule & Bookings"}
                {activeTab === "inquiries" && "Customer Concierge Inquiries"}
                {activeTab === "services" && "Treatment Catalog & Pricing"}
                {activeTab === "team" && "Master Artisans & Stylists"}
                {activeTab === "gallery" && "Portfolio & Studio Media"}
                {activeTab === "settings" && "Atelier System Settings"}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setNewApptModalOpen(true)}
                className="px-4 py-2.5 bg-elora-noir text-elora-ivory text-xs uppercase tracking-[0.16em] font-semibold hover:bg-elora-brown transition-all shadow-sm flex items-center gap-2"
              >
                <Plus className="w-3.5 h-3.5 text-elora-champagne" />
                <span>New Appointment</span>
              </button>
            </div>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="mt-8 space-y-8 animate-fade-in">
              {/* Metric Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Metric 1 */}
                <div className="bg-white border border-elora-champagne/25 p-5 shadow-luxury">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-elora-taupe font-medium">
                      Active Appointments
                    </span>
                    <div className="w-8 h-8 rounded-full bg-elora-cream/40 flex items-center justify-center text-elora-champagne-dark">
                      <Calendar className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-serif text-3xl text-elora-noir font-medium">
                      {store.metrics.totalAppointments}
                    </span>
                    <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 font-medium border border-amber-200">
                      {store.metrics.pendingAppointments} pending
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-elora-taupe">
                    {store.metrics.confirmedAppointments} confirmed across all salon suites
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="bg-white border border-elora-champagne/25 p-5 shadow-luxury">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-elora-taupe font-medium">
                      Client Inquiries
                    </span>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-serif text-3xl text-elora-noir font-medium">
                      {store.metrics.totalInquiries}
                    </span>
                    <span className="text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 font-medium border border-emerald-200">
                      {store.metrics.newInquiries} new
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-elora-taupe">
                    Average response turnaround: 18 minutes
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="bg-white border border-elora-champagne/25 p-5 shadow-luxury">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-elora-taupe font-medium">
                      Atelier Artisans
                    </span>
                    <div className="w-8 h-8 rounded-full bg-elora-cream/40 flex items-center justify-center text-elora-champagne-dark">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-serif text-3xl text-elora-noir font-medium">
                      {store.metrics.activeStylistsCount}
                    </span>
                    <span className="text-[11px] text-elora-brown bg-elora-cream/60 px-2 py-0.5 font-medium">
                      of {store.stylists.length} available
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-elora-taupe">
                    All private suites fully operational
                  </p>
                </div>

                {/* Metric 4 */}
                <div className="bg-white border border-elora-champagne/25 p-5 shadow-luxury">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-elora-taupe font-medium">
                      Projected Day Bookings
                    </span>
                    <div className="w-8 h-8 rounded-full bg-elora-cream/40 flex items-center justify-center text-elora-champagne-dark">
                      <DollarSign className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-serif text-3xl text-elora-champagne-dark font-medium">
                      ₹{store.metrics.estimatedRevenue.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-emerald-700 flex items-center gap-1 font-medium">
                    <TrendingUp className="w-3 h-3" />
                    <span>Based on confirmed bookings</span>
                  </p>
                </div>
              </div>

              {/* Two Column Grid: Appointments & Inquiries */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left 7 cols: Upcoming Schedule */}
                <div className="lg:col-span-7 bg-white border border-elora-champagne/25 p-6 shadow-luxury">
                  <div className="flex items-center justify-between pb-4 border-b border-elora-champagne/15">
                    <div>
                      <h2 className="font-serif text-xl text-elora-noir font-medium">
                        Today & Upcoming Schedule
                      </h2>
                      <p className="text-xs text-elora-taupe mt-0.5">
                        Live appointments booked across master styling suites
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("appointments")}
                      className="text-xs text-elora-champagne-dark hover:underline flex items-center gap-1 uppercase tracking-wider font-semibold"
                    >
                      <span>View All ({store.appointments.length})</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-elora-champagne/10 mt-2">
                    {store.appointments.slice(0, 4).map((appt) => (
                      <div key={appt.id} className="py-3.5 flex items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-xs text-elora-noir">
                              {appt.clientName}
                            </span>
                            <span className="text-[10px] text-elora-taupe font-mono">
                              ({appt.id})
                            </span>
                            <span
                              className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                                appt.status === "Confirmed"
                                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                  : appt.status === "Pending"
                                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {appt.status}
                            </span>
                          </div>
                          <p className="text-xs text-elora-brown">{appt.serviceName}</p>
                          <p className="text-[11px] text-elora-taupe flex items-center gap-3">
                            <span>Stylist: {appt.stylistName}</span>
                            <span>•</span>
                            <span>{appt.date} at {appt.time}</span>
                          </p>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span className="font-serif text-sm font-medium text-elora-champagne-dark block">
                            ₹{appt.priceInr.toLocaleString("en-IN")}
                          </span>
                          <div className="flex items-center gap-1.5 mt-1 justify-end">
                            {appt.status === "Pending" && (
                              <button
                                type="button"
                                onClick={() => {
                                  store.updateAppointmentStatus(appt.id, "Confirmed");
                                  showToast(`Appointment ${appt.id} confirmed.`);
                                }}
                                className="px-2 py-0.5 bg-emerald-700 text-white text-[10px] uppercase font-semibold hover:bg-emerald-800"
                              >
                                Confirm
                              </button>
                            )}
                            <a
                              href={`https://wa.me/${appt.clientPhone.replace(/[^\d]/g, "")}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 text-emerald-700 hover:bg-emerald-50 rounded"
                              title="Chat on WhatsApp"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 5 cols: Pending Inquiries */}
                <div className="lg:col-span-5 bg-white border border-elora-champagne/25 p-6 shadow-luxury">
                  <div className="flex items-center justify-between pb-4 border-b border-elora-champagne/15">
                    <div>
                      <h2 className="font-serif text-xl text-elora-noir font-medium">
                        Concierge Inquiries
                      </h2>
                      <p className="text-xs text-elora-taupe mt-0.5">
                        Direct requests awaiting concierge outreach
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("inquiries")}
                      className="text-xs text-elora-champagne-dark hover:underline flex items-center gap-1 uppercase tracking-wider font-semibold"
                    >
                      <span>View All</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-elora-champagne/10 mt-2">
                    {store.inquiries.slice(0, 3).map((inq) => (
                      <div key={inq.id} className="py-3.5 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-xs text-elora-noir">
                            {inq.fullName}
                          </span>
                          <span
                            className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                              inq.status === "New"
                                ? "bg-blue-50 text-blue-800 border border-blue-200"
                                : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>
                        <p className="text-xs text-elora-brown">{inq.serviceName}</p>
                        <p className="text-[11px] text-elora-taupe">
                          Requested: {inq.preferredDate} ({inq.preferredTime})
                        </p>
                        {inq.notes && (
                          <p className="text-[11px] text-elora-taupe italic line-clamp-1 bg-elora-ivory p-1.5 border border-elora-champagne/20">
                            &ldquo;{inq.notes}&rdquo;
                          </p>
                        )}
                        <div className="pt-1 flex items-center justify-end gap-2">
                          <a
                            href={`https://wa.me/${inq.phoneNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
                              `Hello ${inq.fullName}, this is the concierge desk at Maison Élora Studio regarding your appointment inquiry for ${inq.serviceName}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => store.updateInquiryStatus(inq.id, "Contacted")}
                            className="px-2.5 py-1 bg-emerald-700 text-white text-[10px] uppercase tracking-wider font-semibold hover:bg-emerald-800 flex items-center gap-1"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={`tel:${inq.phoneNumber}`}
                            className="px-2.5 py-1 border border-elora-champagne text-elora-noir text-[10px] uppercase tracking-wider hover:bg-elora-cream/40 flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3 text-elora-champagne-dark" />
                            <span>Call</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: APPOINTMENTS MANAGEMENT */}
          {activeTab === "appointments" && (
            <div className="mt-8 space-y-6 animate-fade-in">
              {/* Filter and Search Bar */}
              <div className="bg-white border border-elora-champagne/25 p-4 sm:p-5 shadow-luxury flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                  {["All", "Confirmed", "Pending", "Completed", "Cancelled"].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setAppointmentFilter(status)}
                      className={`px-3 py-1.5 text-xs uppercase tracking-wider whitespace-nowrap transition-colors ${
                        appointmentFilter === status
                          ? "bg-elora-noir text-elora-ivory font-semibold"
                          : "bg-elora-ivory text-elora-brown hover:bg-elora-cream/50 border border-elora-champagne/20"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-elora-taupe absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search by client or service..."
                    value={appointmentSearch}
                    onChange={(e) => setAppointmentSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-elora-ivory/40 border border-elora-champagne/30 focus:outline-none focus:ring-1 focus:ring-elora-champagne"
                  />
                </div>
              </div>

              {/* Appointments Table */}
              <div className="bg-white border border-elora-champagne/25 shadow-luxury overflow-x-auto">
                {filteredAppointments.length > 0 ? (
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-elora-noir text-elora-ivory border-b border-elora-champagne/20 text-[10px] uppercase tracking-wider">
                        <th className="py-3 px-4">Booking ID</th>
                        <th className="py-3 px-4">Client Details</th>
                        <th className="py-3 px-4">Treatment</th>
                        <th className="py-3 px-4">Assigned Stylist</th>
                        <th className="py-3 px-4">Date & Time</th>
                        <th className="py-3 px-4">Investment</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-elora-champagne/15 text-elora-brown">
                      {filteredAppointments.map((appt) => (
                        <tr key={appt.id} className="hover:bg-elora-ivory/60 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-medium text-elora-noir">
                            {appt.id}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-elora-noir block">
                              {appt.clientName}
                            </span>
                            <span className="text-[11px] text-elora-taupe block">
                              {appt.clientPhone}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-medium text-elora-brown max-w-[200px] truncate">
                            {appt.serviceName}
                          </td>
                          <td className="py-3.5 px-4">{appt.stylistName}</td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span className="block font-medium">{appt.date}</span>
                            <span className="text-[11px] text-elora-taupe">{appt.time}</span>
                          </td>
                          <td className="py-3.5 px-4 font-serif font-medium text-elora-champagne-dark">
                            ₹{appt.priceInr.toLocaleString("en-IN")}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={appt.status}
                              onChange={(e) => {
                                store.updateAppointmentStatus(
                                  appt.id,
                                  e.target.value as AppointmentStatus
                                );
                                showToast(`Appointment ${appt.id} marked ${e.target.value}.`);
                              }}
                              className={`text-[11px] px-2 py-1 font-medium border focus:outline-none ${
                                appt.status === "Confirmed"
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                  : appt.status === "Pending"
                                  ? "bg-amber-50 text-amber-800 border-amber-300"
                                  : appt.status === "Completed"
                                  ? "bg-blue-50 text-blue-800 border-blue-300"
                                  : "bg-gray-100 text-gray-700 border-gray-300"
                              }`}
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Pending">Pending</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <a
                                href={`https://wa.me/${appt.clientPhone.replace(/[^\d]/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 text-emerald-700 hover:bg-emerald-50 rounded"
                                title="WhatsApp Client"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                              </a>
                              <button
                                type="button"
                                onClick={() => {
                                  store.deleteAppointment(appt.id);
                                  showToast(`Appointment ${appt.id} removed.`);
                                }}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                                title="Remove Appointment"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-12 text-center space-y-3">
                    <Calendar className="w-10 h-10 text-elora-champagne/40 mx-auto" />
                    <h3 className="font-serif text-lg text-elora-noir">No Appointments Found</h3>
                    <p className="text-xs text-elora-taupe max-w-sm mx-auto">
                      There are no appointments matching your current filter &ldquo;{appointmentFilter}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setAppointmentFilter("All");
                        setAppointmentSearch("");
                      }}
                      className="px-4 py-1.5 text-xs text-elora-champagne-dark border border-elora-champagne hover:underline"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER INQUIRIES */}
          {activeTab === "inquiries" && (
            <div className="mt-8 space-y-6 animate-fade-in">
              {/* Filter and Search Bar */}
              <div className="bg-white border border-elora-champagne/25 p-4 sm:p-5 shadow-luxury flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                  {["All", "New", "Contacted", "Converted", "Archived"].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setInquiryFilter(status)}
                      className={`px-3 py-1.5 text-xs uppercase tracking-wider whitespace-nowrap transition-colors ${
                        inquiryFilter === status
                          ? "bg-elora-noir text-elora-ivory font-semibold"
                          : "bg-elora-ivory text-elora-brown hover:bg-elora-cream/50 border border-elora-champagne/20"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-elora-taupe absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search by client or treatment..."
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-elora-ivory/40 border border-elora-champagne/30 focus:outline-none focus:ring-1 focus:ring-elora-champagne"
                  />
                </div>
              </div>

              {/* Inquiries Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInquiries.length > 0 ? (
                  filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white border border-elora-champagne/25 p-6 shadow-luxury flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-elora-champagne/15 pb-2.5">
                          <span className="font-mono text-[10px] text-elora-taupe font-medium">
                            {inq.id}
                          </span>
                          <span
                            className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                              inq.status === "New"
                                ? "bg-blue-50 text-blue-800 border border-blue-200"
                                : inq.status === "Contacted"
                                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                : inq.status === "Converted"
                                ? "bg-purple-50 text-purple-800 border border-purple-200"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-serif text-lg text-elora-noir font-medium">
                            {inq.fullName}
                          </h3>
                          <div className="text-xs text-elora-taupe space-y-0.5 mt-1">
                            <p className="flex items-center gap-1.5">
                              <Phone className="w-3 h-3 text-elora-champagne-dark" />
                              <span>{inq.phoneNumber}</span>
                            </p>
                            <p>{inq.email}</p>
                          </div>
                        </div>

                        <div className="bg-elora-ivory p-3 border border-elora-champagne/20 space-y-1 text-xs">
                          <p className="font-medium text-elora-brown">{inq.serviceName}</p>
                          <p className="text-[11px] text-elora-taupe">
                            Slot: {inq.preferredDate} at {inq.preferredTime}
                          </p>
                          {inq.notes && (
                            <p className="text-[11px] text-elora-taupe italic pt-1 border-t border-elora-champagne/15">
                              &ldquo;{inq.notes}&rdquo;
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="mt-5 pt-3 border-t border-elora-champagne/15 flex items-center justify-between gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) => {
                            store.updateInquiryStatus(inq.id, e.target.value as InquiryStatus);
                            showToast(`Inquiry marked ${e.target.value}.`);
                          }}
                          className="text-[10px] px-2 py-1 bg-white border border-elora-champagne/30 text-elora-noir focus:outline-none"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Converted">Converted</option>
                          <option value="Archived">Archived</option>
                        </select>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={`https://wa.me/${inq.phoneNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
                              `Hello ${inq.fullName}, this is Maison Élora Studio regarding your appointment inquiry for ${inq.serviceName}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => store.updateInquiryStatus(inq.id, "Contacted")}
                            className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] uppercase font-semibold flex items-center gap-1"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>WhatsApp</span>
                          </a>

                          <a
                            href={`tel:${inq.phoneNumber}`}
                            className="p-1 border border-elora-champagne/40 text-elora-brown hover:bg-elora-cream/40"
                            title="Call client"
                          >
                            <Phone className="w-3.5 h-3.5 text-elora-champagne-dark" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full p-12 text-center bg-white border border-elora-champagne/20">
                    <MessageSquare className="w-10 h-10 text-elora-champagne/40 mx-auto mb-2" />
                    <h3 className="font-serif text-lg text-elora-noir">No Inquiries Found</h3>
                    <p className="text-xs text-elora-taupe">No client inquiries match the current filter.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES & PRICING */}
          {activeTab === "services" && (
            <div className="mt-8 space-y-6 animate-fade-in">
              {/* Category Filter */}
              <div className="bg-white border border-elora-champagne/25 p-4 shadow-luxury flex items-center gap-2 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setServiceCategoryFilter("All")}
                  className={`px-3 py-1.5 text-xs uppercase tracking-wider whitespace-nowrap transition-colors ${
                    serviceCategoryFilter === "All"
                      ? "bg-elora-noir text-elora-ivory font-semibold"
                      : "bg-elora-ivory text-elora-brown hover:bg-elora-cream/50 border border-elora-champagne/20"
                  }`}
                >
                  All Categories ({store.services.length})
                </button>
                {SERVICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setServiceCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs uppercase tracking-wider whitespace-nowrap transition-colors ${
                      serviceCategoryFilter === cat
                        ? "bg-elora-noir text-elora-ivory font-semibold"
                        : "bg-elora-ivory text-elora-brown hover:bg-elora-cream/50 border border-elora-champagne/20"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Services Table */}
              <div className="bg-white border border-elora-champagne/25 shadow-luxury overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-elora-noir text-elora-ivory text-[10px] uppercase tracking-wider">
                      <th className="py-3 px-4">Treatment Name</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Duration</th>
                      <th className="py-3 px-4">Price (INR)</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-elora-champagne/15 text-elora-brown">
                    {filteredServices.map((svc) => (
                      <tr key={svc.id} className="hover:bg-elora-ivory/50">
                        <td className="py-3.5 px-4">
                          <span className="font-semibold text-elora-noir block">
                            {svc.name}
                          </span>
                          {svc.signature && (
                            <span className="text-[9px] uppercase tracking-widest text-elora-champagne-dark font-semibold">
                              Signature Ritual
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">{svc.category}</td>
                        <td className="py-3.5 px-4 font-mono">{svc.durationMinutes} mins</td>
                        <td className="py-3.5 px-4">
                          {editingServiceId === svc.id ? (
                            <div className="flex items-center gap-1.5">
                              <span className="text-elora-taupe">₹</span>
                              <input
                                type="number"
                                value={editPriceValue}
                                onChange={(e) => setEditPriceValue(Number(e.target.value))}
                                className="w-24 px-2 py-1 text-xs border border-elora-champagne bg-white text-elora-noir"
                              />
                              <button
                                type="button"
                                onClick={() => handleSavePrice(svc.id)}
                                className="px-2 py-1 bg-emerald-700 text-white text-[10px] font-semibold"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingServiceId(null)}
                                className="px-2 py-1 bg-gray-200 text-gray-700 text-[10px]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <span className="font-serif text-base text-elora-noir font-medium">
                              ₹{svc.priceInr.toLocaleString("en-IN")}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() => {
                              store.toggleServiceAvailability(svc.id);
                              showToast(`Service availability toggled.`);
                            }}
                            className={`text-[10px] px-2.5 py-1 font-semibold rounded-full ${
                              svc.isAvailable
                                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                : "bg-red-50 text-red-800 border border-red-200"
                            }`}
                          >
                            {svc.isAvailable ? "Available" : "Paused"}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingServiceId(svc.id);
                              setEditPriceValue(svc.priceInr);
                            }}
                            className="p-1 text-elora-champagne-dark hover:text-elora-noir flex items-center gap-1 ml-auto text-xs"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Edit Price</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: TEAM & ARTISANS */}
          {activeTab === "team" && (
            <div className="mt-8 space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {store.stylists.map((st) => (
                  <div
                    key={st.id}
                    className="bg-white border border-elora-champagne/25 p-6 shadow-luxury flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-elora-champagne-dark font-semibold">
                            {st.role}
                          </span>
                          <h3 className="font-serif text-2xl text-elora-noir mt-0.5">
                            {st.name}
                          </h3>
                        </div>
                        <span
                          className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${
                            st.isAvailable
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              : "bg-gray-100 text-gray-700 border border-gray-300"
                          }`}
                        >
                          {st.isAvailable ? "On Duty" : "Off Duty"}
                        </span>
                      </div>

                      <div className="mt-4 text-xs text-elora-taupe space-y-1.5 border-y border-elora-champagne/15 py-3">
                        <div className="flex justify-between">
                          <span>Experience:</span>
                          <span className="font-medium text-elora-noir">{st.experienceYears}+ Years</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Active Clients Today:</span>
                          <span className="font-mono text-elora-noir font-medium">
                            {st.activeClientsToday} clients
                          </span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <span className="text-[10px] uppercase tracking-wider text-elora-taupe font-semibold block mb-1.5">
                          Specialties:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {st.specialties.map((spec) => (
                            <span
                              key={spec}
                              className="px-2 py-0.5 bg-elora-cream/40 text-elora-brown text-[10px] border border-elora-champagne/20"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-elora-champagne/15 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          store.toggleStylistAvailability(st.id);
                          showToast(`${st.name} duty status toggled.`);
                        }}
                        className="text-xs uppercase tracking-wider font-semibold text-elora-champagne-dark hover:underline"
                      >
                        Toggle Availability
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: GALLERY & MEDIA */}
          {activeTab === "gallery" && (
            <div className="mt-8 space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <p className="text-xs text-elora-taupe">
                  Managing {store.gallery.length} visual items currently featured on the public website.
                </p>
                <button
                  type="button"
                  onClick={() => setNewGalleryModalOpen(true)}
                  className="px-4 py-2 bg-elora-noir text-elora-ivory text-xs uppercase tracking-wider font-semibold hover:bg-elora-brown flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5 text-elora-champagne" />
                  <span>Add Photo</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {store.gallery.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-elora-champagne/25 overflow-hidden shadow-luxury group"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-elora-cream">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 bg-elora-noir/80 text-elora-cream text-[9px] uppercase px-2 py-0.5">
                        {item.category}
                      </span>
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <div>
                        <h4 className="font-serif text-sm text-elora-noir font-medium truncate max-w-[200px]">
                          {item.title}
                        </h4>
                        {item.stylistCredit && (
                          <p className="text-[10px] text-elora-taupe mt-0.5">By {item.stylistCredit}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          store.deleteGalleryItem(item.id);
                          showToast("Gallery photo removed.");
                        }}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                        title="Delete photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: SETTINGS */}
          {activeTab === "settings" && (
            <div className="mt-8 max-w-3xl space-y-6 animate-fade-in">
              <div className="bg-white border border-elora-champagne/25 p-6 sm:p-8 shadow-luxury space-y-6">
                <h2 className="font-serif text-2xl text-elora-noir font-medium border-b border-elora-champagne/15 pb-3">
                  Atelier Concierge Configuration
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                      Concierge WhatsApp Number
                    </label>
                    <input
                      type="text"
                      readOnly
                      value="+91 89284 63736"
                      className="w-full px-3 py-2 bg-elora-ivory/50 border border-elora-champagne/30 text-elora-noir font-mono"
                    />
                    <p className="text-[10px] text-elora-taupe mt-1">Configured for floating button & concierge desk.</p>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                      Direct Atelier Phone
                    </label>
                    <input
                      type="text"
                      readOnly
                      value="+91 89284 63736"
                      className="w-full px-3 py-2 bg-elora-ivory/50 border border-elora-champagne/30 text-elora-noir font-mono"
                    />
                  </div>
                </div>

                <div className="border-t border-elora-champagne/15 pt-4">
                  <h3 className="font-serif text-lg text-elora-noir mb-2">Sanctuary Hours</h3>
                  <div className="space-y-1.5 text-xs text-elora-brown">
                    <p>Tuesday – Saturday: 10:00 AM – 8:00 PM</p>
                    <p>Sunday: 11:00 AM – 7:00 PM</p>
                    <p>Monday: Private Bridal Suites Only</p>
                  </div>
                </div>

                <div className="border-t border-elora-champagne/15 pt-4">
                  <h3 className="font-serif text-lg text-elora-noir mb-1">Demo Showcase Status</h3>
                  <p className="text-xs text-elora-taupe leading-relaxed">
                    This administrative portal is part of the Maison Élora showcase for Smritora. All appointments, pricing edits, and customer inquiries persist directly in browser storage for demonstration.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      localStorage.clear();
                      window.location.reload();
                    }}
                    className="mt-4 px-4 py-2 bg-red-800 text-white text-xs uppercase tracking-wider font-semibold hover:bg-red-900"
                  >
                    Reset Demo Data to Factory Defaults
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: NEW APPOINTMENT */}
      {newApptModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-elora-noir/70 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white border border-elora-champagne/40 shadow-2xl p-6 sm:p-8 animate-fade-in text-left">
            <button
              type="button"
              onClick={() => setNewApptModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-elora-taupe hover:text-elora-noir"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl text-elora-noir">Book Atelier Appointment</h3>
            <p className="text-xs text-elora-taupe mt-1 mb-5">
              Schedule a guest directly into the studio calendar.
            </p>

            <form onSubmit={handleCreateAppointment} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                  Client Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Radhika Sharma"
                  value={newApptForm.clientName}
                  onChange={(e) => setNewApptForm({ ...newApptForm, clientName: e.target.value })}
                  className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={newApptForm.clientPhone}
                    onChange={(e) => setNewApptForm({ ...newApptForm, clientPhone: e.target.value })}
                    className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="client@domain.com"
                    value={newApptForm.clientEmail}
                    onChange={(e) => setNewApptForm({ ...newApptForm, clientEmail: e.target.value })}
                    className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                  Treatment / Service
                </label>
                <select
                  value={newApptForm.serviceId}
                  onChange={(e) => setNewApptForm({ ...newApptForm, serviceId: e.target.value })}
                  className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir focus:outline-none bg-white"
                >
                  {store.services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} (₹{s.priceInr.toLocaleString("en-IN")})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                  Assigned Stylist
                </label>
                <select
                  value={newApptForm.stylistId}
                  onChange={(e) => setNewApptForm({ ...newApptForm, stylistId: e.target.value })}
                  className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir focus:outline-none bg-white"
                >
                  {store.stylists.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} — {st.role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newApptForm.date}
                    onChange={(e) => setNewApptForm({ ...newApptForm, date: e.target.value })}
                    className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                    Time Window
                  </label>
                  <input
                    type="text"
                    value={newApptForm.time}
                    onChange={(e) => setNewApptForm({ ...newApptForm, time: e.target.value })}
                    className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setNewApptModalOpen(false)}
                  className="px-4 py-2 border border-elora-champagne/40 text-elora-brown hover:bg-elora-ivory"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-elora-noir text-elora-ivory font-semibold uppercase tracking-wider hover:bg-elora-brown"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NEW GALLERY PHOTO */}
      {newGalleryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-elora-noir/70 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white border border-elora-champagne/40 shadow-2xl p-6 sm:p-8 animate-fade-in text-left">
            <button
              type="button"
              onClick={() => setNewGalleryModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-elora-taupe hover:text-elora-noir"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl text-elora-noir">Add Portfolio Image</h3>
            <p className="text-xs text-elora-taupe mt-1 mb-4">Add a new photo to the public salon gallery.</p>

            <form onSubmit={handleCreateGalleryItem} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                  Photo Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Honey Balayage & Silk Waves"
                  value={newGalleryForm.title}
                  onChange={(e) => setNewGalleryForm({ ...newGalleryForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                  Category
                </label>
                <select
                  value={newGalleryForm.category}
                  onChange={(e) => setNewGalleryForm({ ...newGalleryForm, category: e.target.value })}
                  className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir bg-white"
                >
                  <option value="Hair">Hair</option>
                  <option value="Color">Color</option>
                  <option value="Facial & Skin">Facial & Skin</option>
                  <option value="Bridal">Bridal</option>
                  <option value="Studio Sanctuary">Studio Sanctuary</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  required
                  value={newGalleryForm.image}
                  onChange={(e) => setNewGalleryForm({ ...newGalleryForm, image: e.target.value })}
                  className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-elora-brown font-semibold mb-1">
                  Stylist Credit
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aarav Sen"
                  value={newGalleryForm.stylistCredit}
                  onChange={(e) => setNewGalleryForm({ ...newGalleryForm, stylistCredit: e.target.value })}
                  className="w-full px-3 py-2 border border-elora-champagne/30 text-elora-noir"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setNewGalleryModalOpen(false)}
                  className="px-4 py-2 border border-elora-champagne/40 text-elora-brown hover:bg-elora-ivory"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-elora-noir text-elora-ivory font-semibold uppercase tracking-wider hover:bg-elora-brown"
                >
                  Publish to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
