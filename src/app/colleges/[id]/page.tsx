"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Star,
  BookOpen,
  IndianRupee,
  ShieldCheck,
  TrendingUp,
  Award,
  ArrowLeft,
  MessageSquare,
  Plus
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import SavedButton from "@/components/SavedButton";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorState from "@/components/ErrorState";

interface Props {
  params: Promise<{ id: string }>;
}

export default function CollegeDetailPage({ params }: Props) {
  const router = useRouter();
  const { id } = React.use(params);
  const { user } = useAuth();

  const [college, setCollege] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Review form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);

  // Fetch college details
  const fetchCollegeDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/colleges/${id}`);
      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("College not found");
        }
        throw new Error("Failed to load college details");
      }
      const data = await res.json();
      if (data.success) {
        setCollege(data.data);
      } else {
        throw new Error(data.error || "An error occurred");
      }
    } catch (e: any) {
      setError(e.message || "Something went wrong while loading college details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollegeDetails();
  }, [id]);

  // Submit Review handler (Local Simulation + React State addition for high UX responsiveness)
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setReviewLoading(true);
    // Simulate API delay or post review
    setTimeout(() => {
      const newReview = {
        rating,
        comment: comment.trim(),
        author: user?.name || "Student User",
        createdAt: new Date().toISOString().split("T")[0]
      };

      setCollege((prev: any) => {
        const updatedReviews = [newReview, ...(prev?.reviews || [])];
        // Recompute avg rating
        const totalRating = updatedReviews.reduce((sum: number, r: any) => sum + r.rating, 0);
        const newAvg = totalRating / updatedReviews.length;

        return {
          ...prev,
          reviews: updatedReviews,
          rating: newAvg
        };
      });

      setComment("");
      setRating(5);
      setReviewSuccess(true);
      setReviewLoading(false);

      // Hide success notification after 3 seconds
      setTimeout(() => setReviewSuccess(false), 3000);
    }, 800);
  };

  if (loading) return <LoadingSpinner fullPage />;
  if (error || !college) {
    return (
      <div className="py-20">
        <ErrorState message={error || "College could not be found."} onRetry={fetchCollegeDetails} />
      </div>
    );
  }

  // Format monetary value
  const formatFees = (value: number) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(2)} Lakh`;
    }
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen pb-16 bg-slate-950">
      {/* College Banner Hero */}
      <div className="relative w-full aspect-[21/9] md:aspect-[3/1] max-h-[460px] bg-slate-900 overflow-hidden">
        <img
          src={college.imageUrl}
          alt={college.name}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

        {/* Back Link absolute top */}
        <Link
          href="/colleges"
          className="absolute top-6 left-6 z-10 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-950/80 hover:bg-slate-900 text-slate-300 text-xs font-semibold backdrop-blur-md transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Explore
        </Link>

        {/* Overlay Content */}
        <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {college.examsAccepted.map((exam: string) => (
                <span
                  key={exam}
                  className="px-2.5 py-0.5 rounded-md border border-indigo-500/30 bg-indigo-500/10 text-[10px] font-bold text-indigo-400 uppercase tracking-wider"
                >
                  {exam}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              {college.name}
            </h1>
            <div className="flex items-center gap-1.5 text-slate-300 text-sm">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <span>{college.location}, {college.state}</span>
              <span className="text-slate-600">•</span>
              <div className="flex items-center gap-1 text-yellow-400 font-bold text-sm">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{college.rating.toFixed(1)} Rating</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <SavedButton collegeId={college.id} showText className="py-3 px-5 border-slate-800" />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="mx-auto max-w-7xl px-4 mt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="border border-slate-900 bg-slate-950/40 backdrop-blur-md p-6 md:p-8 rounded-2xl space-y-4">
              <h2 className="text-xl font-bold text-slate-100 border-b border-slate-900 pb-3">
                About the Institution
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                {college.description}
              </p>
            </div>

            {/* Courses Offered */}
            <div className="border border-slate-900 bg-slate-950/40 backdrop-blur-md p-6 md:p-8 rounded-2xl space-y-6">
              <h2 className="text-xl font-bold text-slate-100 border-b border-slate-900 pb-3">
                Offered Courses & Fee Structure
              </h2>
              <div className="divide-y divide-slate-900">
                {college.courses && college.courses.length > 0 ? (
                  college.courses.map((course: any, idx: number) => (
                    <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 first:pt-0 last:pb-0">
                      <div>
                        <h4 className="font-bold text-slate-200 text-sm md:text-base">{course.name}</h4>
                        <span className="block text-xs text-slate-400 mt-0.5">
                          Duration: {course.duration}
                        </span>
                      </div>
                      <div className="text-left sm:text-right shrink-0">
                        <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                          Annual Tuition
                        </span>
                        <span className="font-semibold text-slate-200 text-sm md:text-base">
                          {formatFees(course.fees)} / yr
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 italic py-2">No specific course listings available.</p>
                )}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="border border-slate-900 bg-slate-950/40 backdrop-blur-md p-6 md:p-8 rounded-2xl space-y-6">
              <h2 className="text-xl font-bold text-slate-100 border-b border-slate-900 pb-3">
                Student Reviews ({college.reviews?.length || 0})
              </h2>

              {/* Add Review Form */}
              <div className="p-4 rounded-xl border border-slate-900 bg-slate-900/20">
                <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-indigo-400" />
                  Write an Insider Review
                </h4>
                {user ? (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    {reviewSuccess && (
                      <div className="p-3 text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                        Review submitted successfully! Thank you for sharing your experience.
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Score Rating:</span>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setRating(star)}
                            className="p-1 text-yellow-400 hover:scale-110 active:scale-95 transition-all cursor-pointer"
                          >
                            <Star className={`w-4 h-4 ${star <= rating ? "fill-yellow-400" : "text-slate-600"}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share details about the college life, faculty, hostel, and campus infrastructure..."
                      rows={3}
                      required
                      className="w-full p-3 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                    />

                    <button
                      type="submit"
                      disabled={reviewLoading}
                      className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {reviewLoading ? "Submitting..." : "Submit Review"}
                    </button>
                  </form>
                ) : (
                  <p className="text-xs text-slate-400">
                    Only logged-in students can write reviews.{" "}
                    <Link href="/login" className="text-indigo-400 hover:underline font-semibold">
                      Sign In here
                    </Link>{" "}
                    to publish your experience.
                  </p>
                )}
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {college.reviews && college.reviews.length > 0 ? (
                  college.reviews.map((rev: any, idx: number) => (
                    <div key={idx} className="p-4 rounded-xl border border-slate-900 bg-slate-950 space-y-2.5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-300">{rev.author}</span>
                        <div className="flex items-center gap-1 text-xs text-yellow-400 font-bold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                          <Star className="w-3 h-3 fill-yellow-400" />
                          {rev.rating.toFixed(1)}
                        </div>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed italic">
                        "{rev.comment}"
                      </p>
                      <span className="block text-[10px] text-slate-500 text-right">
                        Posted on: {rev.createdAt}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 italic">No student reviews written yet. Be the first to share your experience!</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Columns */}
          <div className="space-y-6">
            {/* Placements Card */}
            <div className="border border-slate-900 bg-slate-950/60 backdrop-blur-md p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-bold text-slate-200 border-b border-slate-900 pb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                Placement Overview
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-900/60">
                  <span className="text-xs text-slate-400">Average Salary</span>
                  <span className="text-sm font-bold text-white flex items-center gap-0.5">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    {college.avgPackage} LPA
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-900/60">
                  <span className="text-xs text-slate-400">Highest Salary</span>
                  <span className="text-sm font-bold text-white">
                    {college.highestPackage} LPA
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-slate-400">Placement Rate</span>
                  <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {college.placementRate}%
                  </span>
                </div>
              </div>
            </div>

            {/* Fees snapshot */}
            <div className="border border-slate-900 bg-slate-950/60 backdrop-blur-md p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-bold text-slate-200 border-b border-slate-900 pb-2 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-indigo-400" />
                Financial Information
              </h3>
              <div className="space-y-1">
                <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                  Tuition Fees (Avg)
                </span>
                <span className="text-2xl font-bold text-white">
                  {formatFees(college.fees)}
                  <span className="text-xs font-normal text-slate-400"> / year</span>
                </span>
                <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                  * Fees shown are general tuition rates. Hostel fees, examination fees, and miscellaneous development fees are extra and vary.
                </p>
              </div>
            </div>

            {/* Cutoffs & exams */}
            <div className="border border-slate-900 bg-slate-950/60 backdrop-blur-md p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-bold text-slate-200 border-b border-slate-900 pb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" />
                Admissions Cutoffs
              </h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                    General Cutoff Rank
                  </span>
                  <span className="text-lg font-bold text-slate-200">
                    ≤ {college.cutoffRank.toLocaleString()}
                  </span>
                  <span className="block text-[10px] text-slate-400">
                    (Lower ranks have higher preference)
                  </span>
                </div>
                <div className="space-y-2">
                  <span className="block text-xs text-slate-400">Accepted Entrance Exams:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {college.examsAccepted.map((exam: string) => (
                      <span
                        key={exam}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-indigo-400 uppercase tracking-wider"
                      >
                        {exam}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
