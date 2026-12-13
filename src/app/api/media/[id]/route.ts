import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Media from "@/models/Media";
import { requireAdmin } from "@/lib/auth";
import { deleteCloudinaryAsset } from "@/lib/cloudinary";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const { id } = await params;

    const asset = await Media.findById(id);
    if (asset) {
      if (asset.publicId) {
        await deleteCloudinaryAsset(asset.publicId);
      }
      await asset.deleteOne();
    }

    return NextResponse.json({
      success: true,
      message: "Media asset deleted successfully.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete media asset" },
      { status: 500 }
    );
  }
}
