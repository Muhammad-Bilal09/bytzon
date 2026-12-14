import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";

export async function POST(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("admin-session")?.value;
    if (!sessionToken) {
      return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
    }

    const { currentPassword, newPassword } = await request.json();
    if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
      return NextResponse.json({ error: "Both password fields are required." }, { status: 400 });
    }
    if (
      newPassword.length < 12 ||
      !/[a-z]/.test(newPassword) ||
      !/[A-Z]/.test(newPassword) ||
      !/\d/.test(newPassword) ||
      !/[^A-Za-z0-9]/.test(newPassword)
    ) {
      return NextResponse.json(
        { error: "Use at least 12 characters with uppercase, lowercase, a number, and a symbol." },
        { status: 400 },
      );
    }

    const client = await clientPromise;
    const collection = client.db().collection<{
      password: string;
      sessionTokenHash?: string;
    }>("admins");
    const currentSessionHash = createHash("sha256").update(sessionToken).digest("hex");
    const admin = await collection.findOne({ sessionTokenHash: currentSessionHash });
    if (!admin || !(await bcrypt.compare(currentPassword, admin.password))) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
    }
    if (await bcrypt.compare(newPassword, admin.password)) {
      return NextResponse.json(
        { error: "Choose a new password different from your current password." },
        { status: 400 },
      );
    }

    const nextSessionToken = randomBytes(32).toString("hex");
    await collection.updateOne(
      { sessionTokenHash: currentSessionHash },
      {
        $set: {
          password: await bcrypt.hash(newPassword, 12),
          sessionTokenHash: createHash("sha256").update(nextSessionToken).digest("hex"),
        },
      },
    );

    const response = NextResponse.json({ success: true });
    response.cookies.set("admin-session", nextSessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
    return response;
  } catch (error) {
    console.error("Password update error:", error);
    return NextResponse.json({ error: "Unable to update password." }, { status: 500 });
  }
}
