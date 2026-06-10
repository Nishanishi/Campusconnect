import { NextRequest, NextResponse } from "next/server";
import { mockColleges } from "@/lib/mockColleges";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q") || "";
    const location = searchParams.get("location") || "";
    const state = searchParams.get("state") || "";
    const minFees = parseFloat(searchParams.get("minFees") || "0");
    const maxFees = parseFloat(searchParams.get("maxFees") || "10000000");
    const minRating = parseFloat(searchParams.get("minRating") || "0");
    const course = searchParams.get("course") || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.max(1, parseInt(searchParams.get("limit") || "9", 10));
    const skip = (page - 1) * limit;

    try {
      if (process.env.BYPASS_DATABASE === "true") {
        throw new Error("Database connection bypassed by environment config");
      }
      const { db } = await import("@/lib/db");
      // 1. Try fetching from Database
      const where: any = {};

      if (q) {
        where.name = { contains: q, mode: "insensitive" };
      }
      if (location) {
        where.location = { contains: location, mode: "insensitive" };
      }
      if (state) {
        where.state = { contains: state, mode: "insensitive" };
      }

      where.fees = { gte: minFees, lte: maxFees };
      where.rating = { gte: minRating };

      if (course) {
        where.courses = {
          some: {
            name: { contains: course, mode: "insensitive" }
          }
        };
      }

      const [colleges, total] = await Promise.all([
        db.college.findMany({
          where,
          include: {
            courses: true,
            reviews: {
              include: {
                user: { select: { name: true } }
              }
            }
          },
          skip,
          take: limit,
          orderBy: { rating: "desc" }
        }),
        db.college.count({ where })
      ]);

      // Map DB schema reviews to a simple format for the frontend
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
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit)
        },
        source: "database"
      });

    } catch (dbError: any) {
      console.warn("Database query failed in GET /api/colleges. Using fallback mock data:", dbError?.message || dbError);

      // 2. Fallback to in-memory filter
      let filtered = [...mockColleges];

      if (q) {
        filtered = filtered.filter((c) =>
          c.name.toLowerCase().includes(q.toLowerCase())
        );
      }
      if (location) {
        filtered = filtered.filter((c) =>
          c.location.toLowerCase().includes(location.toLowerCase())
        );
      }
      if (state) {
        filtered = filtered.filter((c) =>
          c.state.toLowerCase().includes(state.toLowerCase())
        );
      }

      filtered = filtered.filter((c) => c.fees >= minFees && c.fees <= maxFees);
      filtered = filtered.filter((c) => c.rating >= minRating);

      if (course) {
        filtered = filtered.filter((c) =>
          c.courses.some((crs) =>
            crs.name.toLowerCase().includes(course.toLowerCase())
          )
        );
      }

      const total = filtered.length;
      const results = filtered.slice(skip, skip + limit);

      return NextResponse.json({
        success: true,
        data: results,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit)
        },
        source: "fallback"
      });
    }

  } catch (error) {
    console.error("GET /api/colleges general error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
