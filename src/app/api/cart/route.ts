import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import CartSession from "@/models/CartSession";
import { getAuthUser, getCartSessionId, setCartSessionCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const authUser = await getAuthUser();
    const { sessionId, isNew } = await getCartSessionId();

    const doc = await CartSession.findOne(
      authUser?.id
        ? { $or: [{ userId: authUser.id }, { sessionId }] }
        : { sessionId }
    );

    const res = NextResponse.json({
      success: true,
      data: {
        items: doc?.items || [],
        wishlist: doc?.wishlist || [],
      },
    });

    if (isNew) {
      setCartSessionCookie(res, sessionId);
    }
    return res;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch bag" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const authUser = await getAuthUser();
    const { sessionId, isNew } = await getCartSessionId();
    const body = await req.json();

    const update: Record<string, any> = { sessionId };
    if (authUser?.id) update.userId = authUser.id;
    if (Array.isArray(body.items)) update.items = body.items;
    if (Array.isArray(body.wishlist)) update.wishlist = body.wishlist;

    const doc = await CartSession.findOneAndUpdate(
      { sessionId },
      { $set: update },
      { new: true, upsert: true }
    );

    const res = NextResponse.json({
      success: true,
      data: {
        items: doc.items || [],
        wishlist: doc.wishlist || [],
      },
    });

    if (isNew) {
      setCartSessionCookie(res, sessionId);
    }
    return res;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update bag" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    await connectDB();
    const { sessionId } = await getCartSessionId();
    await CartSession.findOneAndUpdate(
      { sessionId },
      { $set: { items: [] } }
    );
    return NextResponse.json({ success: true, data: { items: [] } });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to clear bag" },
      { status: 500 }
    );
  }
}
