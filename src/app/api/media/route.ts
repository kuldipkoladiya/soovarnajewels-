import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Media from "@/models/Media";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = req.nextUrl;
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const query: Record<string, any> = {};
    if (category && category !== "all") {
      query.category = category;
    }
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const mediaAssets = await Media.find(query).sort({ createdAt: -1 });
    return NextResponse.json({
      success: true,
      count: mediaAssets.length,
      data: mediaAssets,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch media" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const { title, url, category, dimensions, size } = await req.json();

    if (!title || !url) {
      return NextResponse.json(
        { success: false, message: "Title and URL are required." },
        { status: 400 }
      );
    }

    const saved = await Media.create({
      title,
      url,
      category: category || "Handcrafted",
      dimensions: dimensions || "1600 x 1600",
      size: size || "800 KB",
    });

    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create media asset" },
      { status: 500 }
    );
  }
}
