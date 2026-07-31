"use client";

import React, { useState } from "react";
import { usePortal } from "@/context/PortalContext";

export default function AppointmentsPage() {
  const { appointments, bookAppointment, consultant } = usePortal();
  const [type, setType] = useState("Video Consultation (Zoom / Teams)");
  const [date, setDate] = useState("2026-08-05");
  const [time, setTime] = useState("10:00 AM");
  const [notes, setNotes] = useState("");

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    bookAppointment(type, date, time, notes);
    alert(`Appointment Confirmed!\n\nType: ${type}\nDate: ${date} at ${time}\nConsultant: ${consultant.name}\n\nCalendar invite emailed to your address and added to your Scheduled Consultations list.`);
    setNotes("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Consultation Booking</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Appointment Booking Calendar
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Schedule office consultations, home visits, cemetery layout meetings, or video calls with LE2 Memorial planners.
            </p>
          </div>
        </div>
      </div>

      {/* APPOINTMENT LAYOUT (2 COLUMNS) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "var(--space-6)" }} className="apt-layout">
        {/* UPCOMING APPOINTMENTS LIST */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
            Scheduled Consultations ({appointments.length})
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            {appointments.map((apt) => (
              <div
                key={apt.id}
                style={{
                  padding: "var(--space-4) var(--space-5)",
                  backgroundColor: "var(--color-ivory)",
                  borderRadius: "var(--radius-lg)",
                  borderLeft: "4px solid var(--color-gold)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "var(--space-3)",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                    <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--color-obsidian)" }}>{apt.type}</h3>
                    <span className="badge badge-new" style={{ backgroundColor: "var(--color-success-light)", color: "var(--color-success)", fontSize: "10px" }}>
                      {apt.status}
                    </span>
                  </div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "4px" }}>
                    📅 <strong>{apt.date}</strong> at <strong>{apt.time}</strong> with {apt.consultant}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--color-stone)", marginTop: "2px" }}>
                    {apt.notes}
                  </div>
                </div>

                <div style={{ display: "flex", gap: "var(--space-2)" }}>
                  <button onClick={() => alert("Calendar ICS invite downloaded!")} className="btn btn-secondary btn-sm" style={{ fontSize: "11px" }}>
                    Add to Calendar 📅
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOOK NEW APPOINTMENT FORM */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginBottom: "var(--space-4)" }}>
            Schedule New Meeting
          </h3>

          <form onSubmit={handleBook} style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <div>
              <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Meeting Type</label>
              <select className="form-select" value={type} onChange={(e) => setType(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                <option>Video Consultation (Zoom / Teams)</option>
                <option>Midrand Showroom Visit</option>
                <option>Cemetery Site Inspection</option>
                <option>Home Family Consultation</option>
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Preferred Date</label>
                <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} style={{ fontSize: "var(--text-xs)" }} />
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Time Slot</label>
                <select className="form-select" value={time} onChange={(e) => setTime(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>09:00 AM</option>
                  <option>10:00 AM</option>
                  <option>11:30 AM</option>
                  <option>02:00 PM</option>
                  <option>04:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Consultant</label>
              <input type="text" className="form-input" value={consultant.name} disabled style={{ fontSize: "var(--text-xs)", backgroundColor: "var(--color-ivory)" }} />
            </div>

            <div>
              <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Topic / Agenda Notes</label>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="E.g., Review engraving proof, confirm cemetery permit details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={{ fontSize: "var(--text-xs)" }}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-sm" style={{ justifyContent: "center", marginTop: "var(--space-2)" }}>
              Confirm Meeting Booking 📅
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .apt-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
