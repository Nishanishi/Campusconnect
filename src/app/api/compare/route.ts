import { NextRequest, NextResponse } from "next/server";
import { mockColleges } from "@/lib/mockColleges";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const idsString = searchParams.get("ids") || "";

    if (!idsString) {
      return NextResponse.json({ success: true, data: [] });
    }

    const ids = idsString.split(",").map((id) => id.trim()).filter(Boolean);

    if (ids.length === 0) {
      return NextResponse.json({ success: true, data: [] });
    }

    try {
      if (process.env.BYPASS_DATABASE === "true") {
        throw new Error("Database connection bypassed by environment config");
      }
      const { db } = await import("@/lib/db");
      const colleges = await db.college.findMany({
        where: {
          id: { in: ids }
        },
        include: {
          courses: true,
          reviews: {
            include: {
              user: { select: { name: true } }
            }
          }
        }
      });

      const mappedColleges = colleges.map((c) => ({
        ...c,
        reviews: c.reviews.map((r) => ({
          rating: r.rating,
          comment: r.comment,
          author: r.user.name,
          createdAt: r.createdAt.toISOString().split("T")[0]
        }))
      }));

      // Sort according to input ID order
      const sortedColleges = ids
        .map((id) => mappedColleges.find((c) => c.id === id))
        .filter(Boolean);

      return NextResponse.json({ success: true, data: sortedColleges, source: "database" });

    } catch (dbError) {
      console.warn("Database connection failed for comparison API. Checking mock fallbacks.");

      // Fallback: match IDs in mockColleges
      const matchedMocks = ids
        .map((id) => mockColleges.find((c) => c.id === id))
        .filter(Boolean);

      return NextResponse.json({ success: true, data: matchedMocks, source: "fallback" });
    }
  } catch (error) {
    console.error("GET /api/compare error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
