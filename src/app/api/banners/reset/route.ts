import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Banner, { DEFAULT_BANNER_DATA } from "@/models/Banner";
import { requireAdmin } from "@/lib/auth";

export async function POST() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const updated = await Banner.findOneAndUpdate(
      { key: "default_site_visuals" },
      { $set: DEFAULT_BANNER_DATA },
      { new: true, upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Site banners reset to default editorial settings.",
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to reset visuals" },
      { status: 500 }
    );
  }
}
