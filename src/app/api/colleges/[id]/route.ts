import { NextRequest, NextResponse } from "next/server";
import { mockColleges } from "@/lib/mockColleges";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    try {
      if (process.env.BYPASS_DATABASE === "true") {
        throw new Error("Database connection bypassed by environment config");
      }
      const { db } = await import("@/lib/db");
      const college = await db.college.findUnique({
        where: { id },
        include: {
          courses: true,
          reviews: {
            include: {
              user: { select: { name: true } }
            },
            orderBy: { createdAt: "desc" }
          }
        }
      });

      if (!college) {
        // Check if there is a matching mock college with this ID
        const mockMatch = mockColleges.find((c) => c.id === id);
        if (mockMatch) {
          return NextResponse.json({ success: true, data: mockMatch, source: "fallback-direct" });
        }
        return NextResponse.json({ error: "College not found" }, { status: 404 });
      }

      const mappedCollege = {
        ...college,
        reviews: college.reviews.map((r) => ({
          rating: r.rating,
          comment: r.comment,
          author: r.user.name,
          createdAt: r.createdAt.toISOString().split("T")[0]
        }))
      };

      return NextResponse.json({ success: true, data: mappedCollege, source: "database" });

    } catch (dbError) {
      console.warn(`Database connection failed for GET /api/colleges/${id}. Checking fallback mock data.`);
      
      const mockMatch = mockColleges.find((c) => c.id === id);
      if (mockMatch) {
        return NextResponse.json({ success: true, data: mockMatch, source: "fallback" });
      }

      return NextResponse.json({ error: "College not found" }, { status: 404 });
    }
  } catch (error) {
    console.error("GET /api/colleges/[id] error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
