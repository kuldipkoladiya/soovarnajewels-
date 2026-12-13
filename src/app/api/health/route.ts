import { NextResponse } from "next/server";
import { connectDB, isDbReady } from "@/lib/db";
import { isCloudinaryConfigured } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({
      success: true,
      status: "online",
      service: "Soovarna Fine Jewels Full-Stack Next.js API",
      version: "2.0.0",
      database: isDbReady() ? "connected" : "disconnected",
      cloudinary: isCloudinaryConfigured() ? "configured" : "pending_credentials",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development",
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        status: "degraded",
        message: error.message || "Database connection error",
      },
      { status: 500 }
    );
  }
}
