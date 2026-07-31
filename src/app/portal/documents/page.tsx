"use client";

import React, { useRef } from "react";
import { usePortal } from "@/context/PortalContext";

export default function DocumentCentrePage() {
  const { documents, uploadDocument } = usePortal();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const selectedDocIdRef = useRef<string | null>(null);

  const handleTriggerUpload = (docId: string) => {
    selectedDocIdRef.current = docId;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !selectedDocIdRef.current) return;

    const file = files[0];
    uploadDocument(selectedDocIdRef.current, file.name, "File uploaded via customer portal document vault.");
    alert(`File "${file.name}" uploaded successfully! Status updated to Pending Review.`);
    e.target.value = "";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
        accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
      />

      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Compliance & Layout Vault</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Digital Document Centre
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Upload and store cemetery permits, death certificates, ID documents, proof of payments, and grave layout approvals securely.
            </p>
          </div>

          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textAlign: "right" }}>
            🔒 256-bit Encrypted Storage
          </div>
        </div>
      </div>

      {/* DOCUMENT CARDS GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "var(--space-5)" }}>
        {documents.map((doc) => (
          <div
            key={doc.id}
            style={{
              backgroundColor: "var(--color-white)",
              borderRadius: "var(--radius-xl)",
              padding: "var(--space-6)",
              boxShadow: "var(--shadow-xs)",
              border: doc.status === "Additional Required" ? "1.5px solid var(--color-warning)" : "1px solid rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-3)" }}>
                <span className="badge" style={{ backgroundColor: "var(--color-ivory)", color: "var(--color-obsidian)", fontSize: "11px", fontWeight: 700 }}>
                  📄 {doc.type}
                </span>
                <span
                  className="badge"
                  style={{
                    fontSize: "10px",
                    backgroundColor:
                      doc.status === "Approved"
                        ? "var(--color-success-light)"
                        : doc.status === "Pending Review"
                        ? "var(--color-warning-light)"
                        : doc.status === "Additional Required"
                        ? "var(--color-error-light)"
                        : "rgba(0,0,0,0.06)",
                    color:
                      doc.status === "Approved"
                        ? "var(--color-success)"
                        : doc.status === "Pending Review"
                        ? "var(--color-warning)"
                        : doc.status === "Additional Required"
                        ? "var(--color-error)"
                        : "var(--color-stone)",
                  }}
                >
                  {doc.status}
                </span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)", marginBottom: "var(--space-2)" }}>
                {doc.type}
              </h3>

              {doc.fileName ? (
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", backgroundColor: "var(--color-ivory)", padding: "var(--space-3)", borderRadius: "var(--radius-md)", marginBottom: "var(--space-3)" }}>
                  <div style={{ fontWeight: 700, color: "var(--color-obsidian)", wordBreak: "break-all" }}>{doc.fileName}</div>
                  <div style={{ marginTop: "4px" }}>Uploaded on {doc.uploadDate}</div>
                </div>
              ) : (
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", backgroundColor: "var(--color-ivory)", padding: "var(--space-3)", borderRadius: "var(--radius-md)", marginBottom: "var(--space-3)", border: "1px dashed var(--color-sand)" }}>
                  No file uploaded yet.
                </div>
              )}

              {doc.notes && (
                <div style={{ fontSize: "11px", color: "var(--color-stone)", lineHeight: 1.5, marginBottom: "var(--space-4)" }}>
                  <strong>Note:</strong> {doc.notes}
                </div>
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-4)" }}>
              {doc.fileName && (
                <button
                  onClick={() => alert(`Downloading file: ${doc.fileName}...`)}
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1, justifyContent: "center", fontSize: "11px" }}
                >
                  Download ⬇️
                </button>
              )}

              <button
                onClick={() => handleTriggerUpload(doc.id)}
                className="btn btn-primary btn-sm"
                style={{ flex: 1, justifyContent: "center", fontSize: "11px" }}
              >
                {doc.fileName ? "Re-upload 🔄" : "Upload File 📤"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
