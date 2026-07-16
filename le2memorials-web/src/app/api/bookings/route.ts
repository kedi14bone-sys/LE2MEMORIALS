import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "src", "data", "bookings.json");

// Helper to read bookings from JSON file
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

// Helper to write bookings to JSON file
function writeBookings(data: any) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Error writing bookings file:", error);
    return false;
  }
}

// GET all bookings, sorted by Expected Unveiling Date by default
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.toLowerCase() || "";
    const status = searchParams.get("status") || "";
    const sortBy = searchParams.get("sortBy") || "unveiling-asc"; // default sort: closest unveiling date first

    let bookings = readBookings();

    // Filters
    if (status && status !== "all") {
      bookings = bookings.filter((b: any) => b.status === status);
    }

    if (search) {
      bookings = bookings.filter(
        (b: any) =>
          b.contactName.toLowerCase().includes(search) ||
          b.id.toLowerCase().includes(search) ||
          (b.productName && b.productName.toLowerCase().includes(search)) ||
          b.cemeteryLocation.toLowerCase().includes(search)
      );
    }

    // Sorting
    bookings.sort((a: any, b: any) => {
      if (sortBy === "unveiling-asc") {
        if (!a.expectedUnveilingDate) return 1;
        if (!b.expectedUnveilingDate) return -1;
        return new Date(a.expectedUnveilingDate).getTime() - new Date(b.expectedUnveilingDate).getTime();
      }
      if (sortBy === "unveiling-desc") {
        if (!a.expectedUnveilingDate) return 1;
        if (!b.expectedUnveilingDate) return -1;
        return new Date(b.expectedUnveilingDate).getTime() - new Date(a.expectedUnveilingDate).getTime();
      }
      if (sortBy === "date-desc") {
        return new Date(b.date || "").getTime() - new Date(a.date || "").getTime();
      }
      if (sortBy === "amount-desc") {
        return b.amount - a.amount;
      }
      return 0;
    });

    return NextResponse.json({ success: true, data: bookings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST new booking / quote request
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      contactName,
      contactPhone,
      contactEmail,
      productCode,
      productName,
      cemeteryLocation,
      installationProvince,
      expectedUnveilingDate,
      amount,
      additionalNotes,
    } = body;

    // MANDATORY FIELD VALIDATION
    if (!contactName || !contactPhone || !contactEmail || !cemeteryLocation || !installationProvince || !expectedUnveilingDate) {
      return NextResponse.json(
        {
          success: false,
          error: "All mandatory fields must be completed: Name, Phone, Email, Cemetery Location, Province, and Expected Unveiling Date.",
        },
        { status: 400 }
      );
    }

    const bookings = readBookings();
    
    // Generate unique 6-digit Quote Reference Number
    const randomRef = Math.floor(100000 + Math.random() * 900000);
    const newId = `LE2-${randomRef}`;

    const newBooking = {
      id: newId,
      contactName,
      contactPhone,
      contactEmail,
      productCode: productCode || "Custom",
      productName: productName || "Custom Monument Layout",
      cemeteryLocation,
      installationProvince,
      expectedUnveilingDate,
      amount: amount || 0,
      status: "New",
      date: new Date().toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" }),
      additionalNotes: additionalNotes || "",
    };

    bookings.push(newBooking);
    writeBookings(bookings);

    // SIMULATED AUTOMATED EMAIL TO OWNER (LE2 Admin Inbox)
    console.log(`
========================================================================
[AUTOMATED EMAIL NOTIFICATION SENT TO ADMIN INBOX]
To: info@le2memorials.co.za
Subject: 🔔 NEW Booking & Installation Quote: ${newBooking.id}
Date: ${new Date().toISOString()}

Dear LE2 Memorials Team,

A new tombstone booking / quote request has been submitted by a client:

Reference: ${newBooking.id}
Client Name: ${newBooking.contactName}
Phone / WhatsApp: ${newBooking.contactPhone}
Email: ${newBooking.contactEmail}
Prefer WhatsApp: Yes

Monument Ordered: ${newBooking.productName} (${newBooking.productCode})
Quote Amount: R ${newBooking.amount.toLocaleString("en-ZA")}

Cemetery Name & Region: ${newBooking.cemeteryLocation}
Target Province: ${newBooking.installationProvince}
Expected Unveiling Date: ${newBooking.expectedUnveilingDate}

Additional Notes:
"${newBooking.additionalNotes}"

Actions Required:
1. Contact client within 24 hours to confirm monument specifics and unveil deadline.
2. Draft engraving stencil and send proof via WhatsApp.
3. Finalize payment deposit to initialize manufacturing.
========================================================================
    `);

    return NextResponse.json({ success: true, data: newBooking });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PATCH to update booking status (New -> Quoted -> Approved)
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: "ID and Status are required." }, { status: 400 });
    }

    const bookings = readBookings();
    const index = bookings.findIndex((b: any) => b.id === id);

    if (index === -1) {
      return NextResponse.json({ success: false, error: "Booking not found." }, { status: 404 });
    }

    bookings[index].status = status;
    writeBookings(bookings);

    return NextResponse.json({ success: true, data: bookings[index] });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
