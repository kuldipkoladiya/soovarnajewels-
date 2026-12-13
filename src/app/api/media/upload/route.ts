import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Media from "@/models/Media";
import { requireAdmin } from "@/lib/auth";
import { uploadBufferToCloudinary } from "@/lib/cloudinary";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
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

    const formData = await req.formData();
    const file = formData.get("file");
    const title = (formData.get("title") as string) || "";
    const category = (formData.get("category") as string) || "General";
    const folderInput = formData.get("folder") as string | null;

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid image or video file." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadFolder =
      folderInput ||
      `soovarna_jewels/${category.toLowerCase().replace(/\s+/g, "_")}`;

    const cloudinaryResult = await uploadBufferToCloudinary(buffer, {
      folder: uploadFolder,
    });

    await connectDB();

    const savedAsset = await Media.create({
      title: title || file.name.replace(/\.[^/.]+$/, ""),
      category,
      url: cloudinaryResult.secure_url,
      publicId: cloudinaryResult.public_id,
      format: cloudinaryResult.format || file.type.split("/")[1] || "jpg",
      size: formatBytes(cloudinaryResult.bytes || file.size),
      dimensions: `${cloudinaryResult.width || 1600} x ${cloudinaryResult.height || 1600}`,
      bytes: cloudinaryResult.bytes || file.size,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Media asset uploaded to Cloudinary successfully!",
        data: savedAsset,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to upload asset to Cloudinary.",
      },
      { status: 500 }
    );
  }
}
