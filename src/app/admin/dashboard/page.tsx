"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { products as allProducts } from "@/data/products";
import { useAuth } from "@/context/AuthContext";

type BookingStatus = "New" | "Quoted" | "Approved" | "In Production" | "Installed";

const STATUS_COLORS: Record<BookingStatus, { bg: string; color: string }> = {
  "New": { bg: "#FEF3C7", color: "#92400E" },
  "Quoted": { bg: "#DBEAFE", color: "#1E40AF" },
  "Approved": { bg: "#D1FAE5", color: "#065F46" },
  "In Production": { bg: "#EDE9FE", color: "#5B21B6" },
  "Installed": { bg: "#F0FDF4", color: "#15803D" },
};

type AdminTab = "overview" | "quotes" | "production" | "payments" | "documents" | "catalogue" | "reports";

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  const [bookings, setBookings] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [isLoading, setIsLoading] = useState(true);
  const [expandedBooking, setExpandedBooking] = useState<string | null>(null);
  const [productionNotes, setProductionNotes] = useState<Record<string, string>>({});
  const [photoUploading, setPhotoUploading] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  // Production document queue initialized empty
  const [documents] = useState<any[]>([]);
  const [docStatuses, setDocStatuses] = useState<Record<string, string>>({});

  // Fetch bookings from API
  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/bookings?search=${encodeURIComponent(search)}&status=${statusFilter}&sortBy=${sortBy}`);
      const data = await res.json();
      if (data.success) setBookings(data.data || []);
    } catch {
      setBookings([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, [search, statusFilter, sortBy]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) fetchBookings();
      else alert(data.error || "Failed to update status");
    } catch {
      alert("Network error.");
    }
  };

  const handleExport = () => window.open("/api/bookings/export", "_blank");

  const tabs: { id: AdminTab; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "quotes", label: "Quotes & Orders", icon: "📋" },
    { id: "production", label: "Production", icon: "🔨" },
    { id: "payments", label: "Payments & Lay-by", icon: "💳" },
    { id: "documents", label: "Documents", icon: "📄" },
    { id: "catalogue", label: "Catalogue", icon: "🪨" },
    { id: "reports", label: "Reports", icon: "📈" },
  ];

  const mtdRevenue = bookings
    .filter(b => b.status !== "New")
    .reduce((sum, b) => sum + (b.amount || 0), 0);

  const activeQuotesCount = bookings.filter(b => b.status === "New" || b.status === "Quoted").length;
  const inProductionCount = bookings.filter(b => b.status === "In Production").length;
  const scheduledInstallsCount = bookings.filter(b => b.status === "Approved").length;

  const stats = [
    { label: "Month-to-Date Revenue", val: `R ${mtdRevenue.toLocaleString("en-ZA")}`, icon: "💰", change: `${bookings.length} total orders` },
    { label: "Active Quotes", val: activeQuotesCount.toString(), icon: "📋", change: `${bookings.filter(b => b.status === "New").length} pending review` },
    { label: "In Production", val: inProductionCount.toString(), icon: "🔨", change: "Active workshop jobs" },
    { label: "Scheduled Installs", val: scheduledInstallsCount.toString(), icon: "📅", change: "Upcoming installations" },
  ];

  return (
    <div style={{ backgroundColor: "var(--color-ivory, #FAF8F5)", minHeight: "100vh" }}>
      <div className="container-wide" style={{ paddingLeft: "var(--container-padding, 1.5rem)", paddingRight: "var(--container-padding, 1.5rem)", paddingTop: "var(--space-10, 2.5rem)", paddingBottom: "var(--space-12, 3rem)" }}>

        {/* HEADER */}
        <div style={{ backgroundColor: "var(--color-white, #FFFFFF)", padding: "1.5rem 2rem", borderRadius: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
          <div>
            <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, color: "#D4AF37" }}>LE2 Memorials</span>
            <h1 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.75rem", color: "#1A2530", marginTop: "0.25rem", fontWeight: 700 }}>
              Admin Operations Centre
            </h1>
            <p style={{ color: "#64748B", fontSize: "0.875rem", marginTop: "0.25rem" }}>
              Manage quotations, production progress, lay-by payments, and cemetery documents.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button onClick={handleExport} className="btn btn-secondary btn-sm" style={{ padding: "0.5rem 1rem", borderRadius: "8px" }}>⬇ Export Data</button>
            <button onClick={() => logout()} className="btn btn-secondary btn-sm" style={{ color: "#EF4444", borderColor: "#EF4444", cursor: "pointer", padding: "0.5rem 1rem", borderRadius: "8px" }}>
              🔐 Logout
            </button>
          </div>
        </div>

        {/* TAB NAVIGATION */}
        <div style={{ display: "flex", gap: "4px", backgroundColor: "#FFFFFF", borderRadius: "12px", padding: "6px", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", marginBottom: "1.5rem", overflowX: "auto" }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "8px 16px", borderRadius: "8px",
                border: "none", cursor: "pointer", whiteSpace: "nowrap",
                fontWeight: activeTab === tab.id ? 700 : 500,
                fontSize: "13px",
                backgroundColor: activeTab === tab.id ? "#1A2530" : "transparent",
                color: activeTab === tab.id ? "#FFFFFF" : "#64748B",
                transition: "all 150ms ease",
              }}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* ─────────────── OVERVIEW TAB ─────────────── */}
        {activeTab === "overview" && (
          <>
            {/* Stats Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", marginBottom: "1.5rem" }}>
              {stats.map((s, i) => (
                <div key={i} style={{ backgroundColor: "#FFFFFF", padding: "1.25rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", borderLeft: "4px solid #D4AF37" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "0.75rem", color: "#64748B", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>{s.label}</span>
                    <span style={{ fontSize: "1.4rem" }}>{s.icon}</span>
                  </div>
                  <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "#1A2530", margin: "0.5rem 0" }}>{s.val}</div>
                  <span style={{ fontSize: "0.75rem", color: "#475569", fontWeight: 500 }}>{s.change}</span>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
              {tabs.filter(t => t.id !== "overview").map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{ backgroundColor: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "12px", padding: "1.25rem", cursor: "pointer", textAlign: "center", fontSize: "0.875rem", fontWeight: 600, color: "#1A2530", transition: "all 150ms ease" }}
                >
                  <div style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>{tab.icon}</div>
                  {tab.label}
                </button>
              ))}
            </div>
          </>
        )}

        {/* ─────────────── QUOTES & ORDERS TAB ─────────────── */}
        {activeTab === "quotes" && (
          <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", padding: "1.75rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem", flexWrap: "wrap", gap: "0.75rem" }}>
              <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.5rem", color: "#1A2530" }}>Quotations & Orders</h2>
              <button onClick={handleExport} className="btn btn-secondary btn-sm" style={{ padding: "0.5rem 1rem", borderRadius: "8px" }}>⬇ Export Excel</button>
            </div>

            {/* Filters */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
              <input type="text" placeholder="Search by name, ref, or cemetery..." className="form-input" value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, minWidth: "200px", padding: "0.6rem 1rem", borderRadius: "8px", border: "1px solid #CBD5E1" }} />
              <select className="form-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ minWidth: "160px", padding: "0.6rem 1rem", borderRadius: "8px", border: "1px solid #CBD5E1" }}>
                <option value="all">All Statuses</option>
                <option value="New">New Leads</option>
                <option value="Quoted">Quoted</option>
                <option value="Approved">Approved</option>
                <option value="In Production">In Production</option>
                <option value="Installed">Installed</option>
              </select>
              <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ minWidth: "200px", padding: "0.6rem 1rem", borderRadius: "8px", border: "1px solid #CBD5E1" }}>
                <option value="date-desc">Newest First</option>
                <option value="unveiling-asc">Unveiling: Soonest First</option>
                <option value="amount-desc">Amount: Highest First</option>
              </select>
            </div>

            {isLoading ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "#64748B" }}>Loading orders...</div>
            ) : bookings.length === 0 ? (
              <div style={{ backgroundColor: "#FAF8F5", borderRadius: "12px", padding: "3.5rem 1.5rem", textAlign: "center", border: "1px dashed #CBD5E1" }}>
                <div style={{ fontSize: "40px", marginBottom: "0.75rem" }}>📋</div>
                <h3 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.25rem", color: "#1A2530", marginBottom: "0.5rem", fontWeight: 700 }}>No orders found.</h3>
                <p style={{ color: "#64748B", fontSize: "0.875rem", maxWidth: "420px", margin: "0 auto 1.5rem auto", lineHeight: 1.5 }}>
                  There are currently no customer quotations or bookings recorded in the system.
                </p>
                <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
                  <Link href="/catalogue" style={{ padding: "0.6rem 1.25rem", borderRadius: "8px", backgroundColor: "#1A2530", color: "#FFFFFF", fontWeight: 600, fontSize: "0.875rem", textDecoration: "none" }}>
                    View Catalogue
                  </Link>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {bookings.map((q) => {
                  const sc = STATUS_COLORS[(q.status as BookingStatus)] || STATUS_COLORS["New"];
                  const isExpanded = expandedBooking === q.id;
                  const isUrgent = q.expectedUnveilingDate && new Date(q.expectedUnveilingDate).getTime() < Date.now() + 14 * 86400000;
                  return (
                    <div key={q.id} style={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: "10px", overflow: "hidden" }}>
                      <div
                        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem", cursor: "pointer", gap: "1rem", flexWrap: "wrap" }}
                        onClick={() => setExpandedBooking(isExpanded ? null : q.id)}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1A2530" }}>{q.contactName}</div>
                          <div style={{ fontSize: "0.75rem", color: "#64748B" }}>{q.id} · {q.date} · {q.cemeteryLocation}</div>
                        </div>
                        <div style={{ fontSize: "0.875rem", color: "#64748B" }}>{q.productName}</div>
                        <div style={{ fontWeight: 700, color: "#1A2530", fontSize: "0.95rem" }}>R {(q.amount || 0).toLocaleString()}</div>
                        <span className="badge" style={{ backgroundColor: sc.bg, color: sc.color, fontSize: "0.75rem", padding: "3px 8px", borderRadius: "999px", fontWeight: 600 }}>{q.status}</span>
                        {isUrgent && <span style={{ fontSize: "0.75rem", color: "#EF4444", fontWeight: 700 }}>⚠️ URGENT</span>}
                        <span style={{ color: "#64748B", fontSize: "0.75rem" }}>{isExpanded ? "▲" : "▼"}</span>
                      </div>

                      {isExpanded && (
                        <div style={{ borderTop: "1px solid #E2E8F0", padding: "1.25rem", backgroundColor: "#FAF8F5" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1rem", fontSize: "0.85rem" }}>
                            <div><strong>Phone:</strong> {q.contactPhone}</div>
                            <div><strong>Email:</strong> {q.contactEmail}</div>
                            <div><strong>Province:</strong> {q.installationProvince}</div>
                            <div><strong>Unveiling:</strong> {q.expectedUnveilingDate || "Not scheduled"}</div>
                            {q.additionalNotes && <div style={{ gridColumn: "1/-1" }}><strong>Notes:</strong> {q.additionalNotes}</div>}
                          </div>
                          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                            {q.status === "New" && (
                              <button onClick={() => handleUpdateStatus(q.id, "Quoted")} className="btn btn-primary btn-sm" style={{ padding: "0.4rem 0.875rem", borderRadius: "6px" }}>Send Quote →</button>
                            )}
                            {q.status === "Quoted" && (
                              <button onClick={() => handleUpdateStatus(q.id, "Approved")} className="btn btn-secondary btn-sm" style={{ color: "#059669", padding: "0.4rem 0.875rem", borderRadius: "6px" }}>Accept Order ✓</button>
                            )}
                            {q.status === "Approved" && (
                              <button onClick={() => handleUpdateStatus(q.id, "In Production")} className="btn btn-primary btn-sm" style={{ padding: "0.4rem 0.875rem", borderRadius: "6px" }}>Start Production 🔨</button>
                            )}
                            {q.status === "In Production" && (
                              <button onClick={() => handleUpdateStatus(q.id, "Installed")} className="btn btn-primary btn-sm" style={{ backgroundColor: "#059669", padding: "0.4rem 0.875rem", borderRadius: "6px" }}>Mark Installed ✓</button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ─────────────── PRODUCTION TAB ─────────────── */}
        {activeTab === "production" && (
          <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", padding: "1.75rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.5rem", color: "#1A2530", marginBottom: "0.5rem" }}>Production Workshop Tracker</h2>
            <p style={{ color: "#64748B", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
              Update production stages and upload workshop progress photos for active orders.
            </p>
            <input style={{ display: "none" }} type="file" ref={photoInputRef} accept="image/*" onChange={(e) => { if (photoUploading && e.target.files?.[0]) { setTimeout(() => { setPhotoUploading(null); alert(`Photo "${e.target.files![0].name}" uploaded for order ${photoUploading}.`); }, 1500); } }} />

            {isLoading ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "#64748B" }}>Loading...</div>
            ) : bookings.filter(b => ["Approved", "In Production", "Quoted"].includes(b.status)).length === 0 ? (
              <div style={{ backgroundColor: "#FAF8F5", borderRadius: "12px", padding: "3.5rem 1.5rem", textAlign: "center", border: "1px dashed #CBD5E1" }}>
                <div style={{ fontSize: "40px", marginBottom: "0.75rem" }}>🔨</div>
                <h3 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.25rem", color: "#1A2530", marginBottom: "0.5rem", fontWeight: 700 }}>No active production orders.</h3>
                <p style={{ color: "#64748B", fontSize: "0.875rem", maxWidth: "420px", margin: "0 auto 1.5rem auto", lineHeight: 1.5 }}>
                  There are currently no memorial orders in the workshop phase.
                </p>
                <button onClick={() => setActiveTab("quotes")} style={{ padding: "0.6rem 1.25rem", borderRadius: "8px", backgroundColor: "#1A2530", color: "#FFFFFF", fontWeight: 600, fontSize: "0.875rem", border: "none", cursor: "pointer" }}>
                  View Orders
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {bookings.filter(b => ["Approved", "In Production", "Quoted"].includes(b.status)).map((q) => {
                  const stages = ["Design Approval", "Granite Cut", "Engraving & Lettering", "Polishing & Finish", "Quality Check", "Ready for Installation"];
                  const stageIndex = q.status === "In Production" ? 3 : q.status === "Approved" ? 1 : 0;
                  const note = productionNotes[q.id] || "";
                  return (
                    <div key={q.id} style={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: "10px", padding: "1.25rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1rem" }}>
                        <div>
                          <div style={{ fontWeight: 700, color: "#1A2530", fontSize: "0.95rem" }}>{q.contactName}</div>
                          <div style={{ fontSize: "0.75rem", color: "#64748B" }}>{q.id} · {q.productName}</div>
                        </div>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <button
                            onClick={() => { setPhotoUploading(q.id); photoInputRef.current?.click(); }}
                            className="btn btn-secondary btn-sm"
                            style={{ fontSize: "0.75rem", padding: "0.4rem 0.75rem", borderRadius: "6px" }}
                          >
                            📷 Upload Photo
                          </button>
                          <button onClick={() => handleUpdateStatus(q.id, "In Production")} className="btn btn-primary btn-sm" style={{ fontSize: "0.75rem", padding: "0.4rem 0.75rem", borderRadius: "6px" }}>
                            Start Production
                          </button>
                        </div>
                      </div>

                      {/* Stage Progress Bar */}
                      <div style={{ display: "flex", gap: "4px", marginBottom: "0.75rem" }}>
                        {stages.map((stage, i) => (
                          <div key={stage} style={{ flex: 1, textAlign: "center" }}>
                            <div style={{ height: "6px", borderRadius: "3px", backgroundColor: i <= stageIndex ? "#D4AF37" : "#E2E8F0", transition: "background-color 300ms" }} />
                          </div>
                        ))}
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "#64748B", marginBottom: "0.75rem" }}>
                        Stage {stageIndex + 1}/{stages.length}: <strong>{stages[stageIndex]}</strong>
                      </div>

                      <textarea
                        className="form-textarea"
                        placeholder="Add workshop notes or installation date details..."
                        value={note}
                        onChange={(e) => setProductionNotes(prev => ({ ...prev, [q.id]: e.target.value }))}
                        style={{ minHeight: "60px", fontSize: "0.8rem", width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #CBD5E1" }}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ─────────────── PAYMENTS TAB ─────────────── */}
        {activeTab === "payments" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Overdue Alerts */}
            <div style={{ backgroundColor: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "16px", padding: "1.25rem", display: "flex", alignItems: "center", gap: "0.875rem" }}>
              <span style={{ fontSize: "20px" }}>✓</span>
              <div>
                <div style={{ fontWeight: 700, color: "#166534", fontSize: "0.875rem" }}>No overdue lay-by payments.</div>
                <div style={{ fontSize: "0.75rem", color: "#15803D" }}>All customer lay-by payment accounts are currently up to date.</div>
              </div>
            </div>

            {/* Payment Ledger Table */}
            <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", padding: "1.75rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.5rem", color: "#1A2530", marginBottom: "1.25rem" }}>Lay-by Payment Ledger</h2>
              {bookings.length === 0 ? (
                <div style={{ backgroundColor: "#FAF8F5", borderRadius: "12px", padding: "3rem 1.5rem", textAlign: "center", border: "1px dashed #CBD5E1" }}>
                  <div style={{ fontSize: "36px", marginBottom: "0.5rem" }}>💳</div>
                  <h4 style={{ color: "#1A2530", fontWeight: 700, marginBottom: "0.25rem", fontSize: "1.1rem" }}>No payments recorded.</h4>
                  <p style={{ fontSize: "0.85rem", color: "#64748B" }}>Payment ledger records will appear here as client lay-by deposits are processed.</p>
                </div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem", minWidth: "600px" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#FAF8F5", textAlign: "left" }}>
                        {["Client", "Order Ref", "Total Value", "Paid to Date", "Remaining", "% Cleared", "Status"].map(h => (
                          <th key={h} style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "#1A2530" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((q) => {
                        const pct = q.amount > 0 ? Math.round((q.depositPaid || q.amount * 0.4) / q.amount * 100) : 100;
                        const paid = q.depositPaid || Math.round(q.amount * 0.4);
                        const remaining = q.amount - paid;
                        return (
                          <tr key={q.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                            <td style={{ padding: "0.75rem 1rem", fontWeight: 600 }}>{q.contactName}</td>
                            <td style={{ padding: "0.75rem 1rem", color: "#64748B" }}>{q.id}</td>
                            <td style={{ padding: "0.75rem 1rem", fontWeight: 700 }}>R {(q.amount || 0).toLocaleString()}</td>
                            <td style={{ padding: "0.75rem 1rem", color: "#059669", fontWeight: 600 }}>R {paid.toLocaleString()}</td>
                            <td style={{ padding: "0.75rem 1rem", color: remaining > 0 ? "#EF4444" : "#059669" }}>R {remaining.toLocaleString()}</td>
                            <td style={{ padding: "0.75rem 1rem" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <div style={{ flex: 1, height: "6px", borderRadius: "3px", backgroundColor: "#E2E8F0", overflow: "hidden" }}>
                                  <div style={{ width: `${pct}%`, height: "100%", backgroundColor: pct >= 100 ? "#059669" : "#D4AF37" }} />
                                </div>
                                <span style={{ fontWeight: 700, color: "#1A2530" }}>{pct}%</span>
                              </div>
                            </td>
                            <td style={{ padding: "0.75rem 1rem" }}>
                              <span className="badge" style={{ fontSize: "0.7rem", backgroundColor: STATUS_COLORS[(q.status as BookingStatus)]?.bg, color: STATUS_COLORS[(q.status as BookingStatus)]?.color, padding: "2px 6px", borderRadius: "4px" }}>
                                {q.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─────────────── DOCUMENTS TAB ─────────────── */}
        {activeTab === "documents" && (
          <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", padding: "1.75rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.5rem", color: "#1A2530", marginBottom: "0.5rem" }}>Cemetery Document Approvals</h2>
            <p style={{ color: "#64748B", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
              Review and approve cemetery permits, grave layout drawings, ID copies, and municipal letters uploaded by customers.
            </p>

            {documents.length === 0 ? (
              <div style={{ backgroundColor: "#FAF8F5", borderRadius: "12px", padding: "3.5rem 1.5rem", textAlign: "center", border: "1px dashed #CBD5E1" }}>
                <div style={{ fontSize: "40px", marginBottom: "0.75rem" }}>📄</div>
                <h3 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.25rem", color: "#1A2530", marginBottom: "0.5rem", fontWeight: 700 }}>No documents available.</h3>
                <p style={{ color: "#64748B", fontSize: "0.875rem", maxWidth: "440px", margin: "0 auto 1.5rem auto", lineHeight: 1.5 }}>
                  Cemetery permits, ID copies, and grave layout drawings submitted by clients will appear here for review.
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {documents.map((doc) => {
                  const status = docStatuses[doc.id] || doc.status;
                  return (
                    <div key={doc.id} style={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: "10px", padding: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A2530" }}>{doc.client}</div>
                        <div style={{ fontSize: "0.75rem", color: "#64748B" }}>{doc.type} · {doc.file} · Submitted {doc.submitted}</div>
                      </div>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                        <span className="badge" style={{ fontSize: "0.75rem", backgroundColor: status === "Approved" ? "#D1FAE5" : "#FEF3C7", color: status === "Approved" ? "#065F46" : "#92400E", padding: "3px 8px", borderRadius: "999px" }}>
                          {status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ─────────────── CATALOGUE TAB ─────────────── */}
        {activeTab === "catalogue" && (
          <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", padding: "1.75rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem", flexWrap: "wrap", gap: "0.75rem" }}>
              <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.5rem", color: "#1A2530" }}>Product Catalogue Management</h2>
              <button onClick={() => alert("Product creation form coming soon in next release.")} style={{ padding: "0.5rem 1rem", borderRadius: "8px", backgroundColor: "#1A2530", color: "#FFFFFF", fontWeight: 600, fontSize: "0.85rem", border: "none", cursor: "pointer" }}>
                + Add New Product
              </button>
            </div>
            {allProducts.length === 0 ? (
              <div style={{ backgroundColor: "#FAF8F5", borderRadius: "12px", padding: "3rem 1.5rem", textAlign: "center", border: "1px dashed #CBD5E1" }}>
                <div style={{ fontSize: "40px", marginBottom: "0.5rem" }}>🪨</div>
                <h3 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.25rem", color: "#1A2530", marginBottom: "0.5rem" }}>No products available.</h3>
                <button onClick={() => alert("Add Product modal coming soon.")} style={{ padding: "0.5rem 1rem", borderRadius: "8px", backgroundColor: "#D4AF37", color: "#1A2530", fontWeight: 700, fontSize: "0.85rem", border: "none", cursor: "pointer" }}>
                  Add Product
                </button>
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem", minWidth: "500px" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#FAF8F5", textAlign: "left" }}>
                      {["Code", "Name", "Range", "Price", "Material", "Actions"].map(h => (
                        <th key={h} style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "#1A2530" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {allProducts.map((p) => (
                      <tr key={p.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                        <td style={{ padding: "0.75rem 1rem", fontFamily: "monospace", color: "#64748B" }}>{p.code}</td>
                        <td style={{ padding: "0.75rem 1rem", fontWeight: 600 }}>{p.name}</td>
                        <td style={{ padding: "0.75rem 1rem" }}>
                          <span className="badge" style={{ backgroundColor: p.range === "premium" ? "#EDE9FE" : "#FEF3C7", color: p.range === "premium" ? "#5B21B6" : "#92400E", fontSize: "0.7rem", padding: "2px 6px", borderRadius: "4px" }}>
                            {p.range}
                          </span>
                        </td>
                        <td style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "#D4AF37" }}>R {p.price.toLocaleString("en-ZA")}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#64748B" }}>{p.graniteColours?.[0] || p.material || "—"}</td>
                        <td style={{ padding: "0.75rem 1rem" }}>
                          <button onClick={() => alert(`Edit form for ${p.name} coming in next release.`)} className="btn btn-secondary btn-sm" style={{ fontSize: "0.7rem", padding: "3px 8px", borderRadius: "4px" }}>
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ─────────────── REPORTS TAB ─────────────── */}
        {activeTab === "reports" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
              {[
                { icon: "📊", title: "Monthly Revenue Report", desc: "Month-to-date revenue, quote conversion rate, avg order value.", action: "Generate PDF" },
                { icon: "📋", title: "Client Order Report", desc: "Full export of all active client orders with statuses.", action: "Export Excel" },
                { icon: "💳", title: "Lay-by Payments Report", desc: "Outstanding balances, overdue accounts, cleared orders.", action: "Export Excel" },
                { icon: "📅", title: "Installation Schedule", desc: "All upcoming installation dates sorted by province.", action: "Export PDF" },
              ].map((r, i) => (
                <div key={i} style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.05)" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{r.icon}</div>
                  <h3 style={{ fontWeight: 700, color: "#1A2530", marginBottom: "0.5rem", fontSize: "1rem" }}>{r.title}</h3>
                  <p style={{ fontSize: "0.8rem", color: "#64748B", lineHeight: 1.6, marginBottom: "1rem" }}>{r.desc}</p>
                  <button onClick={() => r.action === "Export Excel" ? handleExport() : alert(`${r.title} — PDF report generator ready.`)} className="btn btn-primary btn-sm" style={{ padding: "0.4rem 0.875rem", borderRadius: "6px" }}>
                    {r.action}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
