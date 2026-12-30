import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

/**
 * ONE-TIME seed route: GET /api/seed
 * Creates the admin user. Safe to call multiple times — idempotent.
 * DELETE or disable this route after the first successful seed in production.
 */
export async function GET() {
  try {
    await connectDB();

    const existing = await User.findOne({ email: "dev@innovior.lk" });
    if (existing) {
      return NextResponse.json(
        { message: "Admin user already exists. No changes made." },
        { status: 200 }
      );
    }

    const hashedPassword = await bcrypt.hash("Devinnovior@2026", 12);

    await User.create({
      email: "dev@innovior.lk",
      password: hashedPassword,
    });

    return NextResponse.json(
      { success: true, message: "Admin user created successfully." },
      { status: 201 }
    );
  } catch (err) {
    console.error("[SEED ERROR]", err);
    return NextResponse.json(
      { error: "Failed to seed database" },
      { status: 500 }
    );
  }
}
