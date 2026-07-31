// ============================================================
// LE2 MEMORIALS — PORTAL MOCK DATA
// All data is representative demo data for UI development.
// Replace with real API calls when backend is integrated.
// ============================================================

export const portalCustomer = {
  id: "CUS-001",
  name: "Sipho Nkosi",
  firstName: "Sipho",
  email: "sipho.nkosi@example.co.za",
  phone: "082 123 4567",
  avatarInitials: "SN",
  memberSince: "2026-01-15",
  address: "45 Mimosa Street, Midrand, Gauteng",
};

export const portalConsultant = {
  name: "Peter Mashigo",
  title: "Senior Memorial Consultant",
  initials: "PM",
  phone: "062 733 6016",
  whatsapp: "27627336016",
  online: true,
};

// ── JOURNEY STAGES ──────────────────────────────────────────
export type StageStatus = "completed" | "active" | "upcoming";

export interface JourneyStage {
  id: number;
  label: string;
  status: StageStatus;
  date: string | null;
  estimatedDate: string | null;
  staffMember: string | null;
  notes: string | null;
  hasImage: boolean;
}

export const journeyStages: JourneyStage[] = [
  { id: 1,  label: "Quote Submitted",            status: "completed", date: "2026-05-20", estimatedDate: null,        staffMember: "Peter Mashigo",     notes: "Customer submitted online quote for Classic Grey Single BM-01.", hasImage: false },
  { id: 2,  label: "Consultant Assigned",        status: "completed", date: "2026-05-21", estimatedDate: null,        staffMember: "Peter Mashigo",     notes: "Peter Mashigo assigned as your primary consultant.", hasImage: false },
  { id: 3,  label: "Design Approved",            status: "completed", date: "2026-05-28", estimatedDate: null,        staffMember: "Peter Mashigo",     notes: "Layout proof emailed. Customer approved via WhatsApp.", hasImage: true },
  { id: 4,  label: "Deposit Received",           status: "completed", date: "2026-06-02", estimatedDate: null,        staffMember: "Accounts Team",     notes: "R3 000 deposit received via EFT. Reference: LE2-748392.", hasImage: false },
  { id: 5,  label: "Granite Ordered",            status: "completed", date: "2026-06-05", estimatedDate: null,        staffMember: "Thabo Dlamini",     notes: "Rustenburg Grey A-Grade granite slab ordered from supplier.", hasImage: false },
  { id: 6,  label: "Granite Received",           status: "completed", date: "2026-06-18", estimatedDate: null,        staffMember: "Thabo Dlamini",     notes: "Slab received and quality-checked at workshop. No defects found.", hasImage: true },
  { id: 7,  label: "Engraving Started",          status: "active",    date: "2026-07-10", estimatedDate: "2026-07-20", staffMember: "Moses Sithole",    notes: "Gold lettering engraving in progress. Approx. 3 days remaining.", hasImage: true },
  { id: 8,  label: "Quality Inspection",         status: "upcoming",  date: null,         estimatedDate: "2026-07-22", staffMember: "Peter Mashigo",    notes: null, hasImage: false },
  { id: 9,  label: "Cemetery Approval Received", status: "upcoming",  date: null,         estimatedDate: "2026-07-25", staffMember: "Peter Mashigo",    notes: null, hasImage: false },
  { id: 10, label: "Installation Scheduled",     status: "upcoming",  date: null,         estimatedDate: "2026-07-28", staffMember: "Install Team",     notes: null, hasImage: false },
  { id: 11, label: "Memorial Installed",         status: "upcoming",  date: null,         estimatedDate: "2026-08-01", staffMember: "Install Team",     notes: null, hasImage: false },
  { id: 12, label: "Project Completed",          status: "upcoming",  date: null,         estimatedDate: "2026-08-02", staffMember: "Peter Mashigo",    notes: null, hasImage: false },
];

// ── PRODUCTION UPDATES ───────────────────────────────────────
export interface ProductionUpdate {
  id: string;
  category: string;
  title: string;
  description: string;
  date: string;
  author: string;
  imageUrl: string | null;
  hasVideo: boolean;
}

export const productionUpdates: ProductionUpdate[] = [
  { id: "pu-1", category: "Engraving",       title: "Gold Lettering Underway",        description: "Moses has started the precision engraving work. The name panel is looking exceptional.",           date: "2026-07-10", author: "Moses Sithole",   imageUrl: "/images/BUDGET/6k/6k(1).png",    hasVideo: false },
  { id: "pu-2", category: "Polishing",       title: "Final Polish Complete",           description: "The granite surface has been polished to a mirror finish. No blemishes detected.",                 date: "2026-07-05", author: "Thabo Dlamini",   imageUrl: "/images/BUDGET/8k/8k(1).png",    hasVideo: false },
  { id: "pu-3", category: "Granite Arrival", title: "Slab Arrived at Workshop",        description: "The Rustenburg Grey A-Grade slab was delivered and inspected. Passed our quality check.",          date: "2026-06-18", author: "Thabo Dlamini",   imageUrl: "/images/BUDGET/10k/10k(1).png",  hasVideo: false },
  { id: "pu-4", category: "Design",          title: "Layout Design Approved",          description: "The customer has approved the final engraving layout. Production is cleared to proceed.",            date: "2026-05-28", author: "Peter Mashigo",   imageUrl: null,                              hasVideo: false },
];

// ── ORDERS ───────────────────────────────────────────────────
export interface Order {
  id: string;
  monument: string;
  code: string;
  status: "Confirmed" | "In Production" | "Scheduled" | "Installed" | "Completed";
  progress: number;
  cemetery: string;
  laybyPaid: number;
  laybyTotal: number;
  nextPaymentDate: string;
  nextPaymentAmount: number;
  startDate: string;
  estimatedCompletion: string;
  warrantyYears: number;
  imageUrl: string;
}

export const orders: Order[] = [
  {
    id: "ORD-57392",
    monument: "Classic Grey Single",
    code: "BM-01",
    status: "In Production",
    progress: 58,
    cemetery: "Westpark Cemetery, JHB",
    laybyPaid: 6000,
    laybyTotal: 10000,
    nextPaymentDate: "2026-08-01",
    nextPaymentAmount: 2000,
    startDate: "2026-06-02",
    estimatedCompletion: "2026-08-02",
    warrantyYears: 10,
    imageUrl: "/images/BUDGET/10k/10k(1).png",
  },
];

// ── QUOTES ───────────────────────────────────────────────────
export type QuoteStatus = "Draft" | "Pending" | "Quoted" | "Accepted" | "In Production";

export interface Quote {
  id: string;
  product: string;
  code: string;
  date: string;
  amount: number;
  status: QuoteStatus;
  imageUrl: string;
  notes: string;
}

export const quotes: Quote[] = [
  { id: "LE2-948274", product: "Executive Zimbabwe Black",  code: "PM-01", date: "2026-07-11", amount: 24500, status: "Quoted",      imageUrl: "/images/PREMIUM/25k/25k(1).png",  notes: "Double memorial with full kerbing and vase set." },
  { id: "LE2-748392", product: "Classic Grey Single",       code: "BM-01", date: "2026-05-20", amount: 10000, status: "In Production", imageUrl: "/images/BUDGET/10k/10k(1).png", notes: "Single upright headstone with gold lettering." },
  { id: "LE2-884521", product: "Heritage Double Memorial",  code: "PM-05", date: "2026-07-22", amount: 38000, status: "Draft",         imageUrl: "/images/PREMIUM/40k/40k(1).png", notes: "Draft — awaiting family confirmation." },
];

// ── PAYMENT HISTORY ──────────────────────────────────────────
export interface Payment {
  id: string;
  date: string;
  amount: number;
  method: string;
  reference: string;
  status: "Confirmed" | "Pending" | "Failed";
}

export const paymentHistory: Payment[] = [
  { id: "PAY-001", date: "2026-06-02", amount: 3000, method: "EFT",     reference: "LE2-748392-DEP", status: "Confirmed" },
  { id: "PAY-002", date: "2026-07-01", amount: 2000, method: "PayFast", reference: "LE2-748392-L01", status: "Confirmed" },
  { id: "PAY-003", date: "2026-07-15", amount: 1000, method: "EFT",     reference: "LE2-748392-L02", status: "Confirmed" },
];

export const upcomingPayments = [
  { date: "2026-08-01", amount: 2000, label: "Monthly Instalment #3" },
  { date: "2026-09-01", amount: 2000, label: "Monthly Instalment #4" },
];

// ── DOCUMENTS ────────────────────────────────────────────────
export type DocStatus = "Approved" | "Pending Review" | "Additional Required" | "Not Uploaded";

export interface PortalDocument {
  id: string;
  type: string;
  fileName: string | null;
  uploadDate: string | null;
  status: DocStatus;
  notes: string | null;
}

export const documents: PortalDocument[] = [
  { id: "doc-1", type: "Death Certificate",     fileName: "death_cert_nkosi.pdf",   uploadDate: "2026-05-25", status: "Approved",             notes: null },
  { id: "doc-2", type: "Cemetery Permit",        fileName: "westpark_permit.pdf",    uploadDate: "2026-06-10", status: "Approved",             notes: null },
  { id: "doc-3", type: "ID Document",            fileName: "id_copy_sipho.pdf",      uploadDate: "2026-05-25", status: "Approved",             notes: null },
  { id: "doc-4", type: "Proof of Payment",       fileName: "eft_proof_june.pdf",     uploadDate: "2026-06-02", status: "Approved",             notes: null },
  { id: "doc-5", type: "Layout / Grave Diagram", fileName: null,                     uploadDate: null,         status: "Additional Required",  notes: "Please upload the official grave layout diagram from the cemetery office." },
  { id: "doc-6", type: "Funeral Programme",      fileName: null,                     uploadDate: null,         status: "Not Uploaded",         notes: null },
];

// ── MESSAGES ─────────────────────────────────────────────────
export interface Message {
  id: string;
  sender: "customer" | "consultant";
  text: string;
  timestamp: string;
  read: boolean;
}

export const messages: Message[] = [
  { id: "msg-1", sender: "consultant", text: "Good morning Sipho! Your granite slab has arrived at our workshop and passed quality inspection. We'll start cutting tomorrow. 🪨",             timestamp: "2026-06-18T08:30:00", read: true },
  { id: "msg-2", sender: "customer",   text: "Great news Peter! Please send me a photo when you can.",                                                                                        timestamp: "2026-06-18T09:15:00", read: true },
  { id: "msg-3", sender: "consultant", text: "Of course! I'll have Moses take a few shots during cutting. Could you also send us the cemetery's layout diagram when you get a chance?",       timestamp: "2026-06-18T09:22:00", read: true },
  { id: "msg-4", sender: "customer",   text: "Yes, I'll get that from the cemetery office tomorrow and upload it to the document section.",                                                    timestamp: "2026-06-18T10:00:00", read: true },
  { id: "msg-5", sender: "consultant", text: "Perfect, thank you. Engraving is set to begin on the 10th of July. You'll receive a notification with photos when we start. Have a lovely day!", timestamp: "2026-06-18T10:05:00", read: true },
  { id: "msg-6", sender: "consultant", text: "Hi Sipho — engraving has started! Moses is doing a beautiful job with the gold lettering. I've uploaded some photos to your production feed. 🙏", timestamp: "2026-07-10T11:00:00", read: false },
];

// ── APPOINTMENTS ─────────────────────────────────────────────
export interface Appointment {
  id: string;
  type: string;
  date: string;
  time: string;
  consultant: string;
  status: "Confirmed" | "Pending" | "Completed";
  notes: string;
}

export const appointments: Appointment[] = [
  { id: "apt-1", type: "Video Consultation", date: "2026-07-30", time: "10:00", consultant: "Peter Mashigo", status: "Confirmed", notes: "Review engraving progress and discuss installation scheduling." },
];

// ── ACTIVITY FEED ─────────────────────────────────────────────
export interface ActivityEvent {
  id: string;
  type: "payment" | "upload" | "update" | "message" | "milestone";
  title: string;
  detail: string;
  timestamp: string;
  icon: string;
}

export const activityFeed: ActivityEvent[] = [
  { id: "act-1", type: "update",    title: "Production Update",     detail: "Engraving started on Classic Grey Single",            timestamp: "2026-07-10T11:00:00", icon: "📸" },
  { id: "act-2", type: "message",   title: "New message from Peter", detail: "Engraving photos uploaded to your production feed",   timestamp: "2026-07-10T11:00:00", icon: "💬" },
  { id: "act-3", type: "payment",   title: "Payment Confirmed",     detail: "R 1,000 received — ref LE2-748392-L02",               timestamp: "2026-07-15T09:30:00", icon: "✅" },
  { id: "act-4", type: "milestone", title: "Milestone Reached",     detail: "Granite polishing completed",                         timestamp: "2026-07-05T14:00:00", icon: "🏆" },
  { id: "act-5", type: "payment",   title: "Payment Confirmed",     detail: "R 2,000 received — ref LE2-748392-L01",               timestamp: "2026-07-01T10:00:00", icon: "✅" },
];

// ── MEMORIAL PAGE ─────────────────────────────────────────────
export const memorialData = {
  deceasedName: "Bongani Sipho Nkosi",
  born: "1958-03-14",
  died: "2026-04-28",
  biography: "Bongani was a beloved father, grandfather, and community leader from Soweto, Johannesburg. He dedicated 30 years to the education of young South Africans as a high school principal. His warmth, wisdom, and unwavering faith touched the lives of thousands. He is deeply missed by all who knew him.",
  cemetery: "Westpark Cemetery, Johannesburg",
  plotNumber: "Section F, Plot 1482",
  verse: "\"I am the resurrection and the life. Whoever believes in me, though he die, yet shall he live.\" — John 11:25",
  guestbook: [
    { author: "Thandiwe Nkosi", relation: "Daughter", message: "Dad, your light shines on in everything we do. We miss you every single day. 💛", date: "2026-05-10" },
    { author: "Rev. Samuel Khumalo", relation: "Pastor", message: "A man of great faith and even greater character. Rest well, Principal Nkosi.", date: "2026-05-12" },
    { author: "Sipho Nkosi Jr", relation: "Son", message: "My hero. My example. My father. Until we meet again.", date: "2026-05-15" },
  ],
};

// ── WARRANTY ─────────────────────────────────────────────────
export const warrantyData = {
  orderId: "ORD-57392",
  monument: "Classic Grey Single (BM-01)",
  warrantyYears: 10,
  activationDate: "2026-08-02", // estimated installation date
  expiryDate: "2036-08-02",
  maintenanceSchedule: [
    { year: 1,  service: "Annual Inspection & Clean",         included: true },
    { year: 2,  service: "Letter Repaint Check",              included: true },
    { year: 3,  service: "Full Clean & Inspection",           included: false },
    { year: 5,  service: "Mid-Term Restoration Assessment",   included: false },
    { year: 10, service: "Full 10-Year Restoration Service",  included: false },
  ],
  carePlans: [
    { id: "basic",    name: "Basic Care",    price: 350,  period: "Annual", features: ["Annual visual inspection", "Surface clean", "Photo report emailed"] },
    { id: "standard", name: "Standard Care", price: 750,  period: "Annual", features: ["Everything in Basic", "Letter repaint if needed", "Moss & stain removal", "Priority scheduling"] },
    { id: "premium",  name: "Premium Care",  price: 1500, period: "Annual", features: ["Everything in Standard", "Full granite restoration", "Vase replacement", "Dedicated care manager"] },
  ],
};
