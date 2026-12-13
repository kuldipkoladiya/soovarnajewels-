import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Banner, { DEFAULT_BANNER_DATA } from "@/models/Banner";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    let bannerDoc = await Banner.findOne({ key: "default_site_visuals" });
    if (!bannerDoc) {
      bannerDoc = await Banner.create({
        key: "default_site_visuals",
        ...DEFAULT_BANNER_DATA,
      });
    }
    return NextResponse.json({ success: true, data: bannerDoc });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to load site visuals" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const updates = await req.json();
    const cleanUpdates = { ...updates };
    delete cleanUpdates._id;
    delete cleanUpdates.key;

    const updatedDoc = await Banner.findOneAndUpdate(
      { key: "default_site_visuals" },
      { $set: cleanUpdates },
      { new: true, upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Site visual assets and banner configuration updated successfully.",
      data: updatedDoc,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update site visuals" },
      { status: 500 }
    );
  }
}
