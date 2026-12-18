import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { addBooking, getBookings } from "@/lib/storage";
import { isValidPhoneNumber } from "libphonenumber-js";
import { error } from "node:console";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const bookings = await getBookings();
  return NextResponse.json(bookings);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const businessName = String(body.businessName || "").trim();
    const businessType = String(body.businessType || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const serviceInterest = String(body.serviceInterest || "").trim();
    const monthlyBudget = String(body.monthlyBudget || "").trim();
    const preferredDate = String(body.preferredDate || "").trim();
    const preferredTime = String(body.preferredTime || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !phone || !serviceInterest) {
      return NextResponse.json(
        { error: "Please fill in your name, email, phone/WhatsApp, and service interest." },
        { status: 400 }
      );
    }


    if (!isValidPhoneNumber(phone)) {
      return NextResponse.json(
        { error: "PLease enter a valid phone number" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const created = await addBooking({
      name,
      businessName: businessName || "Not specified",
      businessType: businessType || "General Business",
      email,
      phone,
      serviceInterest,
      monthlyBudget: monthlyBudget || "Not specified",
      preferredDate: preferredDate || "Flexible",
      preferredTime: preferredTime || "Flexible",
      message,
    });

    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not submit your meeting request. Please try again." },
      { status: 500 }
    );
  }
}
