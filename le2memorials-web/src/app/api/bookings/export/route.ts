import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "src", "data", "bookings.json");

function readBookings() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const fileData = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(fileData);
  } catch (error) {
    console.error("Error reading bookings file:", error);
    return [];
  }
}

export async function GET() {
  try {
    const bookings = readBookings();

    // Generate CSV contents
    const headers = [
      "Quote ID",
      "Client Name",
      "Phone Number",
      "Email Address",
      "Monument Name",
      "Product Code",
      "Cemetery Location",
      "Province",
      "Expected Unveiling Date",
      "Quote Amount (ZAR)",
      "Status",
      "Date Submitted",
      "Additional Notes"
    ];

    const rows = bookings.map((b: any) => [
      b.id,
      `"${b.contactName.replace(/"/g, '""')}"`,
      `"${b.contactPhone}"`,
      `"${b.contactEmail}"`,
      `"${b.productName.replace(/"/g, '""')}"`,
      b.productCode,
      `"${b.cemeteryLocation.replace(/"/g, '""')}"`,
      b.installationProvince,
      b.expectedUnveilingDate || "N/A",
      b.amount,
      b.status,
      b.date,
      `"${(b.additionalNotes || "").replace(/"/g, '""')}"`
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row: any) => row.join(","))
    ].join("\n");

    // Return as downloadable file response
    const response = new NextResponse(csvContent, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=le2-client-bookings-marketing-list.csv"
      }
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
