import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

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

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ collegeId: string }> }
) {
  try {
    const payload = await getUserFromRequest(req);
    const { collegeId } = await params;

    if (!payload) {
      return NextResponse.json({ error: "Unauthorized. Please log in to unsave colleges." }, { status: 401 });
    }

    if (!collegeId) {
      return NextResponse.json({ error: "College ID is required" }, { status: 400 });
    }

    if (process.env.BYPASS_DATABASE === "true") {
      let savedIds = getFallbackSavedIds(req);
      savedIds = savedIds.filter((id) => id !== collegeId);

      const response = NextResponse.json({
        success: true,
        message: "College unsaved from session successfully (fallback)"
      });

      setFallbackSavedIds(response, savedIds);
      return response;
    }

    try {
      const { db } = await import("@/lib/db");
      // Find the saved college record and delete it
      // Prisma delete requires an ID, or deleteMany where userId and collegeId match
      const deletedInfo = await db.savedCollege.deleteMany({
        where: {
          userId: payload.userId,
          collegeId: collegeId
        }
      });

      return NextResponse.json({
        success: true,
        message: "College unsaved successfully",
        count: deletedInfo.count
      });

    } catch (dbError) {
      console.warn("Database error in DELETE /api/saved. Using cookie-based fallback.");

      let savedIds = getFallbackSavedIds(req);
      savedIds = savedIds.filter((id) => id !== collegeId);

      const response = NextResponse.json({
        success: true,
        message: "College unsaved from session successfully (fallback)"
      });

      setFallbackSavedIds(response, savedIds);
      return response;
    }
  } catch (error) {
    console.error("DELETE /api/saved/[collegeId] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
