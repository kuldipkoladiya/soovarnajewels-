import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Please provide both email and password." },
        { status: 400 }
      );
    }

    await connectDB();

    const adminEmail = process.env.ADMIN_EMAIL || "admin@soovarnajewels.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "SoovarnaAdmin2026!";

    // Check configured admin account (ensure persisted in DB too)
    if (
      email.trim().toLowerCase() === adminEmail.toLowerCase() &&
      password === adminPassword
    ) {
      let adminUser = await User.findOne({ email: adminEmail.toLowerCase() });
      if (!adminUser) {
        adminUser = await User.create({
          name: "Soovarna Atelier Director",
          email: adminEmail.toLowerCase(),
          password: adminPassword,
          role: "admin",
          phone: "+91 96384 70305",
        });
      }

      const userPayload = {
        id: adminUser._id.toString(),
        name: adminUser.name,
        email: adminUser.email,
        role: adminUser.role,
      };
      const token = signToken(userPayload);
      const res = NextResponse.json({ success: true, user: userPayload });
      setAuthCookie(res, token);
      return res;
    }

    // Standard MongoDB user authentication
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password credentials." },
        { status: 401 }
      );
    }

    const userPayload = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const token = signToken(userPayload);
    const res = NextResponse.json({ success: true, user: userPayload });
    setAuthCookie(res, token);
    return res;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Authentication failed." },
      { status: 500 }
    );
  }
}
