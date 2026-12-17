import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function GET() {
  try {
    const contacts = await prisma.contact.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(contacts, { status: 200 });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return NextResponse.json(
      { error: "An error occurred while fetching contacts." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body) {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const { name, email, phone, company, message } = body;
    const service = typeof body.service === "string" ? body.service : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format." },
        { status: 400 }
      );
    }

    const newContact = await prisma.contact.create({
      data: {
        name,
        email,
        phone: phone || "",
        company: company || "",
        service,
        message,
        status: "new"
      },
    });

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPassword = process.env.SMTP_PASSWORD;
    const notificationEmail = process.env.CONTACT_NOTIFICATION_EMAIL;
    let emailNotification: "sent" | "not_configured" | "failed" = "not_configured";

    if (smtpHost && smtpUser && smtpPassword && notificationEmail && Number.isInteger(smtpPort)) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPassword },
        });
        await transporter.sendMail({
          from: process.env.SMTP_FROM || smtpUser,
          to: notificationEmail,
          replyTo: email,
          subject: `New website enquiry from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "Not provided"}`,
            `Company: ${company || "Not provided"}`,
            `Service of interest: ${service || "Not specified"}`,
            "",
            "Message:",
            message,
          ].join("\n"),
        });
        emailNotification = "sent";
      } catch (error) {
        emailNotification = "failed";
        console.error("Contact notification email failed:", error);
      }
    } else {
      console.warn("Contact notification email is not configured; submission was saved without email notification.");
    }

    return NextResponse.json(
      { ...newContact, emailNotification },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating contact:", error);
    return NextResponse.json(
      { error: "An error occurred while submitting the contact form." },
      { status: 500 }
    );
  }
}