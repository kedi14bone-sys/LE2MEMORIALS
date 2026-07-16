import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

// Ensure data directory exists for fallback JSON storage
const ENQUIRIES_FILE = path.join(process.cwd(), "src/data/enquiries.json");
function saveEnquiryFallback(data: any) {
  try {
    const dir = path.dirname(ENQUIRIES_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    let enquiries = [];
    if (fs.existsSync(ENQUIRIES_FILE)) {
      const fileContent = fs.readFileSync(ENQUIRIES_FILE, "utf-8");
      enquiries = JSON.parse(fileContent || "[]");
    }
    
    enquiries.push({
      ...data,
      id: `ENQ-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
    });
    
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save enquiry fallback JSON:", err);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, subject, message, honeypot } = body;

    // 1. Honeypot Spam Protection
    if (honeypot) {
      return NextResponse.json(
        { success: false, error: "Spam detected." },
        { status: 400 }
      );
    }

    // 2. Server-side Validation
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Invalid Full Name (minimum 2 characters required)." },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string" || phone.trim().length < 9) {
      return NextResponse.json(
        { success: false, error: "Invalid Phone Number." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid Email Address." },
        { status: 400 }
      );
    }

    if (!subject || typeof subject !== "string" || subject.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Subject is required." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json(
        { success: false, error: "Message must be at least 5 characters long." },
        { status: 400 }
      );
    }

    const enquiryData = { fullName, phone, email, subject, message };

    // 3. Fallback: Always log/save locally so no customer data is lost
    saveEnquiryFallback(enquiryData);

    // 4. Send Email via Nodemailer
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || smtpUser;

    const targetEmail = "dundidit.ent@gmail.com";

    if (smtpHost && smtpPort && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort, 10),
        secure: parseInt(smtpPort, 10) === 465, // true for 465, false for other ports
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"LE2 Memorials Website" <${smtpFrom}>`,
        to: targetEmail,
        replyTo: email,
        subject: `LE2 Memorials Website Enquiry - ${fullName}`,
        text: `
LE2 Memorials Website Enquiry
-----------------------------
Customer Name: ${fullName}
Phone Number:  ${phone}
Email Address: ${email}
Subject:       ${subject}

Message:
${message}

Submitted at: ${new Date().toLocaleString()}
        `,
        html: `
<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #fcfcfc;">
  <h2 style="color: #1A1A1A; border-bottom: 2px solid #B8962E; padding-bottom: 10px;">LE2 Memorials Website Enquiry</h2>
  <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
    <tr>
      <td style="padding: 8px 0; font-weight: bold; width: 150px; color: #4A4A4A;">Customer Name:</td>
      <td style="padding: 8px 0; color: #1A1A1A;">${fullName}</td>
    </tr>
    <tr>
      <td style="padding: 8px 0; font-weight: bold; color: #4A4A4A;">Phone Number:</td>
      <td style="padding: 8px 0; color: #1A1A1A;"><a href="tel:${phone}">${phone}</a></td>
    </tr>
    <tr>
      <td style="padding: 8px 0; font-weight: bold; color: #4A4A4A;">Email Address:</td>
      <td style="padding: 8px 0; color: #1A1A1A;"><a href="mailto:${email}">${email}</a></td>
    </tr>
    <tr>
      <td style="padding: 8px 0; font-weight: bold; color: #4A4A4A;">Subject:</td>
      <td style="padding: 8px 0; color: #1A1A1A; font-weight: bold;">${subject}</td>
    </tr>
  </table>
  <div style="margin-top: 20px; padding: 15px; background-color: #f5f2ee; border-radius: 6px; border-left: 4px solid #B8962E;">
    <h4 style="margin-top: 0; margin-bottom: 10px; color: #4A4A4A;">Message:</h4>
    <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; color: #1A1A1A;">${message}</p>
  </div>
  <div style="margin-top: 25px; font-size: 11px; color: #7A7067; text-align: center;">
    This email was automatically generated from the LE2 Memorials Coming Soon landing page form.
  </div>
</div>
        `,
      };

      await transporter.sendMail(mailOptions);
      return NextResponse.json({ success: true });
    } else {
      console.warn("SMTP credentials not fully configured. Email was simulated but saved to enquiries.json.");
      return NextResponse.json({ 
        success: true, 
        warning: "SMTP not configured. Saved locally." 
      });
    }
  } catch (error: any) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to process enquiry." },
      { status: 500 }
    );
  }
}
