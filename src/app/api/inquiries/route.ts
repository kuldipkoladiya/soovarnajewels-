import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const { searchParams } = req.nextUrl;
    const status = searchParams.get("status");
    const type = searchParams.get("type");

    const query: Record<string, any> = {};
    if (status && status !== "all") query.status = status;
    if (type && type !== "all") query.inquiryType = type;

    const inquiries = await Inquiry.find(query).sort({ createdAt: -1 });
    return NextResponse.json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { name, email, phone, inquiryType, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const saved = await Inquiry.create({
      name,
      email,
      phone: phone || "N/A",
      inquiryType: inquiryType || "bespoke-ring",
      message,
      status: "New",
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you. An atelier master artisan will reach out to you within 24 business hours.",
        data: saved,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    await Inquiry.deleteMany({});
    return NextResponse.json({ success: true, message: "All inquiries purged." });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to purge inquiries" },
      { status: 500 }
    );
  }
}
