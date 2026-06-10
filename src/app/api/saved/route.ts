import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { mockColleges } from "@/lib/mockColleges";

// Helper to get saved IDs from cookies for fallback
function getFallbackSavedIds(req: NextRequest): string[] {
  const cookieVal = req.cookies.get("fallback_saved_colleges")?.value;
  try {
    return cookieVal ? JSON.parse(cookieVal) : [];
  } catch {
    return [];
  }
}

// Helper to set saved IDs in cookies for fallback
function setFallbackSavedIds(response: NextResponse, ids: string[]) {
  response.cookies.set("fallback_saved_colleges", JSON.stringify(ids), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
  });
}

export async function GET(req: NextRequest) {
  try {
    const payload = await getUserFromRequest(req);

    if (!payload) {
      return NextResponse.json({ error: "Unauthorized. Please log in to view saved colleges." }, { status: 401 });
    }

    if (process.env.BYPASS_DATABASE === "true") {
      const savedIds = getFallbackSavedIds(req);
      const data = mockColleges.filter((c) => savedIds.includes(c.id));
      return NextResponse.json({ success: true, data, source: "fallback" });
    }

    try {
      const { db } = await import("@/lib/db");
      const savedColleges = await db.savedCollege.findMany({
        where: { userId: payload.userId },
        include: {
          college: {
            include: {
              courses: true,
              reviews: {
                include: {
                  user: { select: { name: true } }
                }
              }
            }
          }
        }
      });

      const mappedColleges = savedColleges.map((sc) => {
        const c = sc.college;
        return {
          ...c,
          reviews: c.reviews.map((r) => ({
            rating: r.rating,
            comment: r.comment,
            author: r.user.name,
            createdAt: r.createdAt.toISOString().split("T")[0]
          }))
        };
      });

      return NextResponse.json({ success: true, data: mappedColleges, source: "database" });

    } catch (dbError) {
      console.warn("Database error in GET /api/saved. Using cookie-based session fallback.");

      // Fallback: Read from guest fallback cookie
      const savedIds = getFallbackSavedIds(req);
      const data = mockColleges.filter((c) => savedIds.includes(c.id));

      return NextResponse.json({ success: true, data, source: "fallback" });
    }
  } catch (error) {
    console.error("GET /api/saved error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const payload = await getUserFromRequest(req);

    if (!payload) {
      return NextResponse.json({ error: "Unauthorized. Please log in to save colleges." }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    if (!body || !body.collegeId) {
      return NextResponse.json({ error: "College ID is required" }, { status: 400 });
    }

    const { collegeId } = body;

    if (process.env.BYPASS_DATABASE === "true") {
      const savedIds = getFallbackSavedIds(req);
      if (!savedIds.includes(collegeId)) {
        savedIds.push(collegeId);
      }

      const response = NextResponse.json({
        success: true,
        message: "College saved in session successfully (fallback)",
        data: { userId: payload.userId, collegeId }
      });

      setFallbackSavedIds(response, savedIds);
      return response;
    }

    try {
      const { db } = await import("@/lib/db");
      // Check if already saved
      const existing = await db.savedCollege.findUnique({
        where: {
          userId_collegeId: {
            userId: payload.userId,
            collegeId
          }
        }
      });

      if (existing) {
        return NextResponse.json({ success: true, message: "College already saved", data: existing });
      }

      const saved = await db.savedCollege.create({
        data: {
          userId: payload.userId,
          collegeId
        }
      });

      return NextResponse.json({ success: true, message: "College saved successfully", data: saved });

    } catch (dbError) {
      console.warn("Database error in POST /api/saved. Using cookie-based fallback.");

      const savedIds = getFallbackSavedIds(req);
      if (!savedIds.includes(collegeId)) {
        savedIds.push(collegeId);
      }

      const response = NextResponse.json({
        success: true,
        message: "College saved in session successfully (fallback)",
        data: { userId: payload.userId, collegeId }
      });

      setFallbackSavedIds(response, savedIds);
      return response;
    }
  } catch (error) {
    console.error("POST /api/saved error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
