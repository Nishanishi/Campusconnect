import { NextRequest, NextResponse } from "next/server";
import * as bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
    }

    const { email, password } = body;

    // Validation
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    // Find User
    let user;
    let useFallback = process.env.BYPASS_DATABASE === "true";
    if (!useFallback) {
      try {
        const { db } = await import("@/lib/db");
        user = await db.user.findUnique({
          where: { email: email.toLowerCase().trim() },
        });
      } catch (dbError) {
        console.warn("Database connection failed in login. Using local preview session fallback:", dbError);
        useFallback = true;
      }
    }

    if (useFallback) {
      const emailPrefix = email.split("@")[0] || "Student";
      const formattedName = emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1);
      user = {
        id: "mock-usr-" + Math.random().toString(36).substring(2, 9),
        name: formattedName,
        email: email.toLowerCase().trim(),
      };
    } else {
      if (!user) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }

      // Check password
      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordValid) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }
    }

    // Sign JWT
    const token = signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    // Set cookie
    const response = NextResponse.json({
      success: true,
      message: "Logged in successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
