import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getBookings, saveBookings } from "@/lib/storage";
import { BookingStatus } from "@/lib/types";

const ALLOWED_STATUSES: BookingStatus[] = [
  "New",
  "Scheduled",
  "Completed",
  "Archived",
];

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json()) as {
    status?: BookingStatus;
    adminNotes?: string;
  };

  const bookings = await getBookings();
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  const nextStatus =
    body.status && ALLOWED_STATUSES.includes(body.status)
      ? body.status
      : bookings[index].status;

  bookings[index] = {
    ...bookings[index],
    status: nextStatus,
    adminNotes:
      typeof body.adminNotes === "string"
        ? body.adminNotes
        : bookings[index].adminNotes,
  };

  await saveBookings(bookings);
  return NextResponse.json(bookings[index]);
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const bookings = await getBookings();
  const filtered = bookings.filter((b) => b.id !== id);
  if (filtered.length === bookings.length) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  await saveBookings(filtered);
  return NextResponse.json({ deleted: true });
}
