"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { products } from "@/data/products";

export default function AdminDashboard() {
  // Mock metrics
  const stats = [
    { label: "Month-to-Date Revenue", val: "R 142,500", change: "+12.4% vs last month" },
    { label: "Active Quote Requests", val: "18", change: "5 requiring review" },
    { label: "Active Lay-by Contracts", val: "24", change: "2 alerts overdue" },
    { label: "Scheduled Installations", val: "9", change: "Next scheduled: 14 July" },
  ];

  // Dynamic bookings state
  const [bookings, setBookings] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("unveiling-asc");
  const [isLoading, setIsLoading] = useState(true);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/bookings?search=${encodeURIComponent(search)}&status=${statusFilter}&sortBy=${sortBy}`);
      const res = await response.json();
      if (res.success) {
        setBookings(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [search, statusFilter, sortBy]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const res = await response.json();
      if (res.success) {
        fetchBookings();
      } else {
        alert(res.error || "Failed to update status");
      }
    } catch (error) {
      alert("Failed to connect to server");
    }
  };

  return (
    <div style={{ backgroundColor: "var(--color-ivory)", minHeight: "100vh", padding: "var(--space-12) 0" }}>
      <div className="container-wide" style={{ paddingLeft: "var(--container-padding)", paddingRight: "var(--container-padding)" }}>
        
        {/* Admin Dashboard Header */}
        <div
          style={{
            backgroundColor: "var(--color-white)",
            padding: "var(--space-6) var(--space-8)",
            borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-sm)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "var(--space-4)",
            marginBottom: "var(--space-8)",
          }}
        >
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Management Panel</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", marginTop: "var(--space-1)" }}>
              Admin Operations Dashboard
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)" }}>
              Monitor sales performance, pricing updates, lay-by schedules, and install tracking.
            </p>
          </div>
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <button
              onClick={() => window.open("/api/bookings/export")}
              className="btn btn-secondary btn-sm"
            >
              Export Client List (Excel)
            </button>
            <button
              onClick={() => alert("Simulated: Open new product creation drawer...")}
              className="btn btn-primary btn-sm"
            >
              Add New Product
            </button>
          </div>
        </div>

        {/* 1. STATS METRICS GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "var(--space-6)", marginBottom: "var(--space-8)" }}>
          {stats.map((stat, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-6)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
                borderLeft: "4px solid var(--color-gold)",
              }}
            >
              <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", fontWeight: "bold" }}>
                {stat.label}
              </span>
              <div
                style={{
                  fontSize: "var(--text-2xl)",
                  fontWeight: "bold",
                  color: "var(--color-obsidian)",
                  margin: "var(--space-2) 0",
                }}
              >
                {stat.val}
              </div>
              <span style={{ fontSize: "var(--text-xs)", color: "var(--color-success)", fontWeight: "var(--weight-medium)" }}>
                {stat.change}
              </span>
            </div>
          ))}
        </div>

        {/* 2. DUAL COLUMNS LAYOUT */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "var(--space-8)" }}>
          
          {/* Main Area: Quotes Management Table */}
          <section
            style={{
              backgroundColor: "var(--color-white)",
              padding: "var(--space-8)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-sm)",
              overflowX: "auto",
            }}
          >
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-6)" }}>
              Incoming Quotation Enquiries
            </h2>

            <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap", marginBottom: "var(--space-6)" }}>
              <div style={{ flex: 1, minWidth: "200px" }}>
                <input
                  type="text"
                  placeholder="Search client name, ref, cemetery..."
                  className="form-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
              <div style={{ minWidth: "150px" }}>
                <select
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{ width: "100%" }}
                >
                  <option value="all">All Statuses</option>
                  <option value="New">New Leads</option>
                  <option value="Quoted">Quoted</option>
                  <option value="Approved">Approved / Active Orders</option>
                </select>
              </div>
              <div style={{ minWidth: "220px" }}>
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ width: "100%" }}
                >
                  <option value="unveiling-asc">Sort: Unveiling Date (Soonest First)</option>
                  <option value="unveiling-desc">Sort: Unveiling Date (Latest First)</option>
                  <option value="date-desc">Sort: Submitted Date (Newest First)</option>
                  <option value="amount-desc">Sort: Price (Highest First)</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div style={{ textAlign: "center", padding: "var(--space-12) 0", color: "var(--color-stone)" }}>
                Loading bookings database...
              </div>
            ) : bookings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "var(--space-12) 0", color: "var(--color-stone)" }}>
                No client installation bookings found matching the filters.
              </div>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px", fontSize: "var(--text-sm)" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid var(--color-ivory)", color: "var(--color-stone)", textAlign: "left" }}>
                    <th style={{ padding: "var(--space-3) var(--space-4)" }}>Reference / Client</th>
                    <th style={{ padding: "var(--space-3) var(--space-4)" }}>Model Specification</th>
                    <th style={{ padding: "var(--space-3) var(--space-4)" }}>Cemetery Location</th>
                    <th style={{ padding: "var(--space-3) var(--space-4)" }}>Expected Unveiling</th>
                    <th style={{ padding: "var(--space-3) var(--space-4)" }}>Estimated Value</th>
                    <th style={{ padding: "var(--space-3) var(--space-4)" }}>Status</th>
                    <th style={{ padding: "var(--space-3) var(--space-4)", textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((q) => (
                    <tr key={q.id} style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-4)" }}>
                        <div style={{ fontWeight: "bold" }}>{q.contactName}</div>
                        <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>
                          {q.id} | {q.date}
                        </div>
                      </td>
                      <td style={{ padding: "var(--space-4)" }}>{q.productName} ({q.productCode})</td>
                      <td style={{ padding: "var(--space-4)" }}>
                        <div>{q.cemeteryLocation}</div>
                        <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>{q.installationProvince}</span>
                      </td>
                      <td style={{ padding: "var(--space-4)" }}>
                        <div style={{ fontWeight: "var(--weight-semibold)" }}>{q.expectedUnveilingDate || "Not Scheduled"}</div>
                        {q.expectedUnveilingDate && (
                          <span style={{
                            fontSize: "10px",
                            color: new Date(q.expectedUnveilingDate).getTime() < new Date().getTime() + 14 * 24 * 60 * 60 * 1000 ? "var(--color-error)" : "var(--color-stone)",
                            fontWeight: new Date(q.expectedUnveilingDate).getTime() < new Date().getTime() + 14 * 24 * 60 * 60 * 1000 ? "bold" : "normal"
                          }}>
                            {new Date(q.expectedUnveilingDate).getTime() < new Date().getTime() + 14 * 24 * 60 * 60 * 1000 ? "⚠️ URGENT UNVEILING" : "Scheduled"}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "var(--space-4)", fontWeight: "bold" }}>
                        R {q.amount.toLocaleString()}
                      </td>
                      <td style={{ padding: "var(--space-4)" }}>
                        <span
                          className="badge"
                          style={{
                            backgroundColor:
                              q.status === "New"
                                ? "var(--color-error-light)"
                                : q.status === "Quoted"
                                ? "var(--color-warning-light)"
                                : "var(--color-success-light)",
                            color:
                              q.status === "New"
                                ? "var(--color-error)"
                                : q.status === "Quoted"
                                ? "var(--color-warning)"
                                : "var(--color-success)",
                          }}
                        >
                          {q.status}
                        </span>
                      </td>
                      <td style={{ padding: "var(--space-4)", textAlign: "right" }}>
                        <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                          {q.status === "New" && (
                            <button
                              onClick={() => handleUpdateStatus(q.id, "Quoted")}
                              className="btn btn-primary btn-sm"
                              style={{ padding: "4px 8px", fontSize: "11px" }}
                            >
                              Send Invoice Quote
                            </button>
                          )}
                          {q.status === "Quoted" && (
                            <button
                              onClick={() => handleUpdateStatus(q.id, "Approved")}
                              className="btn btn-secondary btn-sm"
                              style={{ padding: "4px 8px", fontSize: "11px", borderColor: "var(--color-success)", color: "var(--color-success)" }}
                            >
                              Accept Order
                            </button>
                          )}
                          <button
                            onClick={() => alert(`Client Contact Details:\n\nName: ${q.contactName}\nPhone: ${q.contactPhone}\nEmail: ${q.contactEmail}\nCemetery: ${q.cemeteryLocation} (${q.installationProvince})\nExpected Unveiling: ${q.expectedUnveilingDate || "N/A"}\nNotes: ${q.additionalNotes || "None"}`)}
                            className="btn btn-secondary btn-sm"
                            style={{ padding: "4px 8px", fontSize: "11px" }}
                          >
                            Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

          </section>

          {/* Sidebar Area: Layby Warnings & Operations Calendar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
            
            {/* Layby Warnings */}
            <section
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-6)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "bold", color: "var(--color-error)", marginBottom: "var(--space-3)" }}>
                Lay-by Alert Warnings
              </h3>
              <p style={{ color: "var(--color-stone)", fontSize: "var(--text-xs)", lineHeight: "1.5", marginBottom: "var(--space-4)" }}>
                Contracts with installments overdue by more than 14 days. Click to trigger automatic WhatsApp reminders.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {[
                  { name: "Patricia Naidoo", ref: "ORD-48201", delay: "18 days overdue", amt: "R 1,500" },
                  { name: "Johannes Nkosi", ref: "ORD-93048", delay: "15 days overdue", amt: "R 2,000" },
                ].map((alertItem, idx) => (
                  <div
                    key={idx}
                    style={{
                      border: "1px solid var(--color-error-light)",
                      borderRadius: "var(--radius-md)",
                      padding: "var(--space-3)",
                      backgroundColor: "#FFF5F5",
                      fontSize: "var(--text-xs)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: "bold", color: "var(--color-obsidian)" }}>{alertItem.name}</div>
                      <div style={{ color: "var(--color-stone)" }}>
                        {alertItem.ref} | {alertItem.delay}
                      </div>
                    </div>
                    <button
                      onClick={() => alert(`Simulating WhatsApp Reminder sent to ${alertItem.name} for payment of ${alertItem.amt}`)}
                      className="btn btn-whatsapp btn-sm"
                      style={{ padding: "4px 8px", fontSize: "10px" }}
                    >
                      Remind
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Sourcing Catalogue List */}
            <section
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-6)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "bold", marginBottom: "var(--space-3)" }}>
                Catalogue Price Admin
              </h3>
              <p style={{ color: "var(--color-stone)", fontSize: "var(--text-xs)", lineHeight: "1.5", marginBottom: "var(--space-4)" }}>
                Quick check on current inventory base pricing.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                {products.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "var(--text-xs)",
                      paddingBottom: "var(--space-2)",
                      borderBottom: "1px solid var(--color-ivory)",
                    }}
                  >
                    <span>{p.name} ({p.code})</span>
                    <strong style={{ color: "var(--color-gold)" }}>R {p.price.toLocaleString()}</strong>
                  </div>
                ))}
              </div>
            </section>

          </div>

        </div>

      </div>
    </div>
  );
}
