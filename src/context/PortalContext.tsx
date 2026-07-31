"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  portalCustomer as defaultCustomer,
  portalConsultant,
  journeyStages as defaultJourneyStages,
  productionUpdates as defaultProductionUpdates,
  orders as defaultOrders,
  quotes as defaultQuotes,
  paymentHistory as defaultPaymentHistory,
  upcomingPayments as defaultUpcomingPayments,
  documents as defaultDocuments,
  messages as defaultMessages,
  appointments as defaultAppointments,
  activityFeed as defaultActivityFeed,
  memorialData as defaultMemorialData,
  warrantyData as defaultWarrantyData,
  PortalDocument,
  Message,
  Appointment,
  Quote,
  Payment,
  ProductionUpdate,
  ActivityEvent,
  JourneyStage,
  Order,
} from "@/data/portalData";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface PortalContextType {
  customer: typeof defaultCustomer;
  consultant: typeof portalConsultant;
  orders: Order[];
  journeyStages: JourneyStage[];
  productionUpdates: ProductionUpdate[];
  quotes: Quote[];
  paymentHistory: Payment[];
  upcomingPayments: typeof defaultUpcomingPayments;
  documents: PortalDocument[];
  messages: Message[];
  appointments: Appointment[];
  activityFeed: ActivityEvent[];
  memorialData: typeof defaultMemorialData;
  warrantyData: typeof defaultWarrantyData;
  familyMembers: FamilyMember[];
  notifications: NotificationItem[];
  unreadMessageCount: number;
  unreadNotificationCount: number;

  // Actions
  makePayment: (orderId: string, amount: number, method: string) => Promise<boolean>;
  uploadDocument: (docId: string, fileName: string, fileNotes?: string) => void;
  sendMessage: (text: string) => void;
  bookAppointment: (type: string, date: string, time: string, notes: string) => void;
  saveCustomDesignQuote: (designData: any) => Quote;
  acceptQuote: (quoteId: string) => void;
  addGuestbookTribute: (author: string, relation: string, message: string) => void;
  subscribeCarePlan: (planId: string) => void;
  bookOneOffService: (serviceTitle: string, price: number) => void;
  inviteFamilyMember: (email: string, role: string) => void;
  updateCustomerProfile: (data: Partial<typeof defaultCustomer>) => void;
  markNotificationsRead: () => void;
  resetAllPortalData: () => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

const STORAGE_KEY = "le2_portal_state_v1";

export function PortalProvider({ children }: { children: React.ReactNode }) {
  // Initialize state from localStorage if available, or default
  const [customer, setCustomer] = useState(defaultCustomer);
  const [orders, setOrders] = useState<Order[]>(defaultOrders);
  const [journeyStages, setJourneyStages] = useState<JourneyStage[]>(defaultJourneyStages);
  const [productionUpdates, setProductionUpdates] = useState<ProductionUpdate[]>(defaultProductionUpdates);
  const [quotes, setQuotes] = useState<Quote[]>(defaultQuotes);
  const [paymentHistory, setPaymentHistory] = useState<Payment[]>(defaultPaymentHistory);
  const [upcomingPayments, setUpcomingPayments] = useState(defaultUpcomingPayments);
  const [documents, setDocuments] = useState<PortalDocument[]>(defaultDocuments);
  const [messages, setMessages] = useState<Message[]>(defaultMessages);
  const [appointments, setAppointments] = useState<Appointment[]>(defaultAppointments);
  const [activityFeed, setActivityFeed] = useState<ActivityEvent[]>(defaultActivityFeed);
  const [memorialData, setMemorialData] = useState(defaultMemorialData);
  const [warrantyData, setWarrantyData] = useState(defaultWarrantyData);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    { id: "fam-1", name: "Thandiwe Nkosi", email: "thandiwe@example.co.za", role: "Payer & Approver" },
    { id: "fam-2", name: "Sipho Nkosi Jr", email: "sipho.jr@example.co.za", role: "Viewer" },
  ]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: "notif-1", title: "Gold Lettering Underway", message: "Moses Sithole updated the production photos for your headstone.", timestamp: "2026-07-10T11:00:00", read: false, link: "/portal/production" },
    { id: "notif-2", title: "Payment Received", message: "R 1,000 payment confirmed via PayFast.", timestamp: "2026-07-15T09:30:00", read: true, link: "/portal/payments" },
  ]);

  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.customer) setCustomer(parsed.customer);
        if (parsed.orders) setOrders(parsed.orders);
        if (parsed.journeyStages) setJourneyStages(parsed.journeyStages);
        if (parsed.productionUpdates) setProductionUpdates(parsed.productionUpdates);
        if (parsed.quotes) setQuotes(parsed.quotes);
        if (parsed.paymentHistory) setPaymentHistory(parsed.paymentHistory);
        if (parsed.upcomingPayments) setUpcomingPayments(parsed.upcomingPayments);
        if (parsed.documents) setDocuments(parsed.documents);
        if (parsed.messages) setMessages(parsed.messages);
        if (parsed.appointments) setAppointments(parsed.appointments);
        if (parsed.activityFeed) setActivityFeed(parsed.activityFeed);
        if (parsed.memorialData) setMemorialData(parsed.memorialData);
        if (parsed.warrantyData) setWarrantyData(parsed.warrantyData);
        if (parsed.familyMembers) setFamilyMembers(parsed.familyMembers);
        if (parsed.notifications) setNotifications(parsed.notifications);
      }
    } catch (e) {
      console.error("Failed to load portal state from localStorage:", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist state changes
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const stateToSave = {
        customer,
        orders,
        journeyStages,
        productionUpdates,
        quotes,
        paymentHistory,
        upcomingPayments,
        documents,
        messages,
        appointments,
        activityFeed,
        memorialData,
        warrantyData,
        familyMembers,
        notifications,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.error("Failed to save portal state to localStorage:", e);
    }
  }, [
    isHydrated,
    customer,
    orders,
    journeyStages,
    productionUpdates,
    quotes,
    paymentHistory,
    upcomingPayments,
    documents,
    messages,
    appointments,
    activityFeed,
    memorialData,
    warrantyData,
    familyMembers,
    notifications,
  ]);

  // Derived unread counts
  const unreadMessageCount = messages.filter((m) => m.sender === "consultant" && !m.read).length;
  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  // ── ACTIONS ────────────────────────────────────────────────

  // 1. Make Payment
  const makePayment = async (orderId: string, amount: number, method: string): Promise<boolean> => {
    const payRef = `LE2-${orderId}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPayment: Payment = {
      id: `PAY-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      amount,
      method,
      reference: payRef,
      status: "Confirmed",
    };

    // Update payment history
    setPaymentHistory((prev) => [newPayment, ...prev]);

    // Update order progress & layby balances
    setOrders((prevOrders) =>
      prevOrders.map((ord) => {
        if (ord.id === orderId || prevOrders.length === 1) {
          const newPaid = ord.laybyPaid + amount;
          const newProgress = Math.min(95, Math.round((newPaid / ord.laybyTotal) * 100));
          return {
            ...ord,
            laybyPaid: newPaid,
            progress: Math.max(ord.progress, newProgress),
          };
        }
        return ord;
      })
    );

    // Log Activity Event
    const newAct: ActivityEvent = {
      id: `act-${Date.now()}`,
      type: "payment",
      title: "Payment Received",
      detail: `R ${amount.toLocaleString()} paid via ${method} (Ref: ${payRef})`,
      timestamp: new Date().toISOString(),
      icon: "💳",
    };
    setActivityFeed((prev) => [newAct, ...prev]);

    // Add Notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: "Payment Confirmed",
      message: `Your payment of R ${amount.toLocaleString()} was processed successfully. Thank you!`,
      timestamp: new Date().toISOString(),
      read: false,
      link: "/portal/payments",
    };
    setNotifications((prev) => [newNotif, ...prev]);

    return true;
  };

  // 2. Upload Document
  const uploadDocument = (docId: string, fileName: string, fileNotes?: string) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc) => {
        if (doc.id === docId) {
          return {
            ...doc,
            fileName,
            uploadDate: new Date().toISOString().split("T")[0],
            status: "Pending Review",
            notes: fileNotes || "Document uploaded by customer. Stonemason staff review in progress.",
          };
        }
        return doc;
      })
    );

    const docItem = documents.find((d) => d.id === docId);
    const docName = docItem ? docItem.type : "Document";

    // Activity log
    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "upload",
        title: "Document Uploaded",
        detail: `${docName} (${fileName}) submitted for cemetery review`,
        timestamp: new Date().toISOString(),
        icon: "📁",
      },
      ...prev,
    ]);

    // Notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: "Document Submitted",
        message: `Your ${docName} was received and is undergoing staff verification.`,
        timestamp: new Date().toISOString(),
        read: false,
        link: "/portal/documents",
      },
      ...prev,
    ]);
  };

  // 3. Send Chat Message
  const sendMessage = (text: string) => {
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: "customer",
      text,
      timestamp: new Date().toISOString(),
      read: true,
    };

    setMessages((prev) => [...prev, userMsg]);

    // Log Activity
    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "message",
        title: "Message Sent",
        detail: `Sent enquiry to ${portalConsultant.name}`,
        timestamp: new Date().toISOString(),
        icon: "💬",
      },
      ...prev,
    ]);

    // Simulated Smart Reply after 1.2s
    setTimeout(() => {
      const replies = [
        `Hi ${customer.firstName}! Thank you for your message. I've noted your request and will check with our workshop engraving team right away.`,
        `Good day ${customer.firstName}! I am reviewing your grave layout permit now. All looks on track for our upcoming installation schedule.`,
        `Thank you ${customer.firstName}! I've passed your note to Thabo at the factory. I will upload photos as soon as the next phase completes.`,
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      const staffMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: "consultant",
        text: randomReply,
        timestamp: new Date().toISOString(),
        read: false,
      };

      setMessages((prev) => [...prev, staffMsg]);

      // Notification
      setNotifications((prev) => [
        {
          id: `notif-${Date.now() + 2}`,
          title: `New Message from ${portalConsultant.name}`,
          message: randomReply.substring(0, 80) + "...",
          timestamp: new Date().toISOString(),
          read: false,
          link: "/portal/messages",
        },
        ...prev,
      ]);
    }, 1200);
  };

  // 4. Book Appointment
  const bookAppointment = (type: string, date: string, time: string, notes: string) => {
    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      type,
      date,
      time,
      consultant: portalConsultant.name,
      status: "Confirmed",
      notes: notes || "Consultation booked online via portal.",
    };

    setAppointments((prev) => [...prev, newApt]);

    // Activity
    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "milestone",
        title: "Appointment Booked",
        detail: `${type} scheduled for ${date} at ${time}`,
        timestamp: new Date().toISOString(),
        icon: "📅",
      },
      ...prev,
    ]);

    // Notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: "Meeting Confirmed",
        message: `${type} with ${portalConsultant.name} confirmed for ${date} at ${time}.`,
        timestamp: new Date().toISOString(),
        read: false,
        link: "/portal/appointments",
      },
      ...prev,
    ]);
  };

  // 5. Save Custom Design Quote
  const saveCustomDesignQuote = (designData: any): Quote => {
    const randomRef = Math.floor(100000 + Math.random() * 900000);
    const newQuote: Quote = {
      id: `LE2-${randomRef}`,
      product: `${designData.style || "Custom Memorial"} (${designData.graniteColour || "Granite"})`,
      code: `CUST-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().split("T")[0].replace(/-/g, "/"),
      amount: designData.totalPrice || 16500,
      status: "Quoted",
      imageUrl: designData.graniteColour?.includes("Black")
        ? "/images/PREMIUM/25k/25k(1).png"
        : "/images/BUDGET/10k/10k(1).png",
      notes: `Custom configured by ${customer.name}. Font: ${designData.engravingFont}, Inlay: ${designData.letteringColour}, Vases: ${designData.vasesCount}`,
    };

    setQuotes((prev) => [newQuote, ...prev]);

    // Activity
    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "update",
        title: "Custom Quote Created",
        detail: `Saved ${newQuote.product} (Ref: ${newQuote.id}) for R ${newQuote.amount.toLocaleString()}`,
        timestamp: new Date().toISOString(),
        icon: "🎨",
      },
      ...prev,
    ]);

    return newQuote;
  };

  // 6. Accept Quote
  const acceptQuote = (quoteId: string) => {
    setQuotes((prevQuotes) =>
      prevQuotes.map((q) => (q.id === quoteId ? { ...q, status: "Accepted" } : q))
    );

    // Activity
    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "milestone",
        title: "Quotation Accepted",
        detail: `Accepted quote ${quoteId}. Proceeding to manufacturing deposit.`,
        timestamp: new Date().toISOString(),
        icon: "✅",
      },
      ...prev,
    ]);
  };

  // 7. Add Guestbook Tribute
  const addGuestbookTribute = (author: string, relation: string, message: string) => {
    const newTribute = {
      author,
      relation,
      message,
      date: new Date().toISOString().split("T")[0],
    };

    setMemorialData((prev) => ({
      ...prev,
      guestbook: [newTribute, ...prev.guestbook],
    }));

    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "update",
        title: "Digital Tribute Added",
        detail: `${author} (${relation}) left a condolence on the memorial page`,
        timestamp: new Date().toISOString(),
        icon: "🕯️",
      },
      ...prev,
    ]);
  };

  // 8. Subscribe Care Plan
  const subscribeCarePlan = (planId: string) => {
    const plan = warrantyData.carePlans.find((p) => p.id === planId);
    const planName = plan ? plan.name : "Care Plan";

    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "milestone",
        title: "Aftercare Plan Subscribed",
        detail: `Enrolled in ${planName} (${plan?.price ? `R${plan.price}/yr` : ""})`,
        timestamp: new Date().toISOString(),
        icon: "🛡️",
      },
      ...prev,
    ]);
  };

  // 9. Book One-Off Service
  const bookOneOffService = (serviceTitle: string, price: number) => {
    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "milestone",
        title: "Service Booked",
        detail: `${serviceTitle} (R ${price.toLocaleString()}) scheduled with maintenance team`,
        timestamp: new Date().toISOString(),
        icon: "🧹",
      },
      ...prev,
    ]);
  };

  // 10. Invite Family Member
  const inviteFamilyMember = (email: string, role: string) => {
    const newMem: FamilyMember = {
      id: `fam-${Date.now()}`,
      name: email.split("@")[0],
      email,
      role,
    };

    setFamilyMembers((prev) => [...prev, newMem]);

    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "update",
        title: "Family Member Invited",
        detail: `Sent invitation to ${email} as ${role}`,
        timestamp: new Date().toISOString(),
        icon: "👥",
      },
      ...prev,
    ]);
  };

  // 11. Update Customer Profile
  const updateCustomerProfile = (data: Partial<typeof defaultCustomer>) => {
    setCustomer((prev) => {
      const updated = { ...prev, ...data };
      if (data.name) {
        const parts = data.name.trim().split(" ");
        updated.firstName = parts[0];
        updated.avatarInitials = parts.map((p) => p[0]).join("").toUpperCase().substring(0, 2);
      }
      return updated;
    });

    setActivityFeed((prev) => [
      {
        id: `act-${Date.now()}`,
        type: "update",
        title: "Profile Updated",
        detail: "Customer account details and preferences saved",
        timestamp: new Date().toISOString(),
        icon: "👤",
      },
      ...prev,
    ]);
  };

  // 12. Mark Notifications Read
  const markNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setMessages((prev) => prev.map((m) => ({ ...m, read: true })));
  };

  // Reset
  const resetAllPortalData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCustomer(defaultCustomer);
    setOrders(defaultOrders);
    setJourneyStages(defaultJourneyStages);
    setProductionUpdates(defaultProductionUpdates);
    setQuotes(defaultQuotes);
    setPaymentHistory(defaultPaymentHistory);
    setUpcomingPayments(defaultUpcomingPayments);
    setDocuments(defaultDocuments);
    setMessages(defaultMessages);
    setAppointments(defaultAppointments);
    setActivityFeed(defaultActivityFeed);
    setMemorialData(defaultMemorialData);
    setWarrantyData(defaultWarrantyData);
  };

  return (
    <PortalContext.Provider
      value={{
        customer,
        consultant: portalConsultant,
        orders,
        journeyStages,
        productionUpdates,
        quotes,
        paymentHistory,
        upcomingPayments,
        documents,
        messages,
        appointments,
        activityFeed,
        memorialData,
        warrantyData,
        familyMembers,
        notifications,
        unreadMessageCount,
        unreadNotificationCount,

        makePayment,
        uploadDocument,
        sendMessage,
        bookAppointment,
        saveCustomDesignQuote,
        acceptQuote,
        addGuestbookTribute,
        subscribeCarePlan,
        bookOneOffService,
        inviteFamilyMember,
        updateCustomerProfile,
        markNotificationsRead,
        resetAllPortalData,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error("usePortal must be used within a PortalProvider");
  }
  return context;
}
