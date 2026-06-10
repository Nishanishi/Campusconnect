import { NextRequest, NextResponse } from "next/server";
import { mockColleges } from "@/lib/mockColleges";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
    }

    const { exam, rank: rawRank } = body;

    // Validation
    if (!exam || rawRank === undefined || rawRank === null) {
      return NextResponse.json({ error: "Exam name and rank are required" }, { status: 400 });
    }

    const rank = parseInt(rawRank, 10);
    if (isNaN(rank) || rank <= 0) {
      return NextResponse.json({ error: "Rank must be a positive integer" }, { status: 400 });
    }

    try {
      if (process.env.BYPASS_DATABASE === "true") {
        throw new Error("Database connection bypassed by environment config");
      }
      const { db } = await import("@/lib/db");
      // 1. Try querying Database
      // In Postgres, examsAccepted is String[] and we can use 'has' operator in Prisma
      const colleges = await db.college.findMany({
        where: {
          examsAccepted: {
            has: exam.toUpperCase()
          },
          cutoffRank: {
            gte: rank
          }
        },
        include: {
          courses: true,
          reviews: {
            include: {
              user: { select: { name: true } }
            }
          }
        },
        // Sort results by rating desc, then placementRate desc
        orderBy: [
          { rating: "desc" },
          { placementRate: "desc" }
        ]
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

      return NextResponse.json({
        success: true,
        data: mappedColleges,
        source: "database"
      });

    } catch (dbError: any) {
      console.warn("Database prediction failed. Falling back to mock data filtering:", dbError?.message || dbError);

      // 2. Fallback to in-memory filter
      const filtered = mockColleges.filter((c) => {
        const acceptsExam = c.examsAccepted.some(
          (ex) => ex.toUpperCase() === exam.toUpperCase()
        );
        const qualifiesRank = c.cutoffRank >= rank;
        return acceptsExam && qualifiesRank;
      });

      // Sort by rating desc, then placementRate desc
      filtered.sort((a, b) => {
        if (b.rating !== a.rating) {
          return b.rating - a.rating;
        }
        return b.placementRate - a.placementRate;
      });

      return NextResponse.json({
        success: true,
        data: filtered,
        source: "fallback"
      });
    }

  } catch (error) {
    console.error("POST /api/predictor error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
