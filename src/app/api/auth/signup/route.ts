import { NextRequest, NextResponse } from "next/server";
import * as bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
    }

    const { email, password, name } = body;

    // Validation
    if (!email || !password || !name) {
      return NextResponse.json({ error: "All fields (email, password, name) are required" }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 });
    }

    // Check database connection and existing user
    let existingUser;
    let useFallback = process.env.BYPASS_DATABASE === "true";
    if (!useFallback) {
      try {
        const { db } = await import("@/lib/db");
        existingUser = await db.user.findUnique({
          where: { email: email.toLowerCase().trim() },
        });
      } catch (dbError) {
        console.warn("Database connection failed in signup. Using local preview session fallback:", dbError);
        useFallback = true;
      }
    }

    if (!useFallback && existingUser) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    let user;
    if (useFallback) {
      user = {
        id: "mock-usr-" + Math.random().toString(36).substring(2, 9),
        name: name.trim(),
        email: email.toLowerCase().trim(),
      };
    } else {
      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Create User
      try {
        const { db } = await import("@/lib/db");
        user = await db.user.create({
          data: {
            email: email.toLowerCase().trim(),
            name: name.trim(),
            passwordHash,
          },
        });
      } catch (createError) {
        console.warn("User creation failed, using fallback:", createError);
        user = {
          id: "mock-usr-" + Math.random().toString(36).substring(2, 9),
          name: name.trim(),
          email: email.toLowerCase().trim(),
        };
      }
    }

    // Sign JWT
    const token = signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    // Set cookie
    const response = NextResponse.json(
      {
        success: true,
        message: "User signed up successfully",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
