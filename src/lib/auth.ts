import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET || "campuscompass_super_secret_fallback_key_123456";

export interface JWTPayload {
  userId: string;
  email: string;
  name: string;
}

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

/**
 * Extracts the user information from the request context.
 * Checks HTTP-only cookies first, then falls back to Authorization headers.
 */
export async function getUserFromRequest(req?: NextRequest): Promise<JWTPayload | null> {
  let token: string | undefined = undefined;

  // 1. Try to read from next/headers cookies (recommended for Server Components and Route Handlers)
  try {
    const cookieStore = await cookies();
    token = cookieStore.get("token")?.value;
  } catch (e) {
    // cookies() might fail if not in a request context, fall back
  }

  // 2. Try to read from request object directly if provided
  if (!token && req) {
    token = req.cookies.get("token")?.value;

    if (!token) {
      const authHeader = req.headers.get("authorization");
      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.substring(7);
      }
    }
  }

  if (!token) return null;

  return verifyToken(token);
}

/**
 * Gets the full user object from the database using request credentials.
 */
export async function getFullUserFromRequest(req?: NextRequest) {
  const payload = await getUserFromRequest(req);
  if (!payload) return null;

  if (process.env.BYPASS_DATABASE === "true") {
    return {
      id: payload.userId,
      email: payload.email,
      name: payload.name,
      createdAt: new Date(),
    };
  }

  try {
    const { db } = await import("./db");
    const user = await db.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });
    return user;
  } catch (error) {
    console.error("Error fetching full user from db:", error);
    return null;
  }
}
