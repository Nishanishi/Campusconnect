"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { BarChart3, Plus, ArrowLeft } from "lucide-react";
import CompareTable from "@/components/CompareTable";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

function ComparePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const idsParam = searchParams.get("ids") || "";

  // 1. Fetch comparison data
  const fetchComparison = async (idsString: string) => {
    if (!idsString) {
      setColleges([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/compare?ids=${idsString}`);
      if (!res.ok) {
        throw new Error("Failed to load comparison data");
      }
      const data = await res.json();
      if (data.success) {
        setColleges(data.data);
      } else {
        throw new Error(data.error || "An error occurred");
      }
    } catch (e: any) {
      setError(e.message || "Failed to load comparison list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Read from query params first, fallback to local storage
    if (idsParam) {
      fetchComparison(idsParam);
    } else {
      try {
        const stored = localStorage.getItem("cc_compare_ids");
        if (stored) {
          const ids = JSON.parse(stored);
          if (ids.length > 0) {
            router.replace(`/compare?ids=${ids.join(",")}`);
            return;
          }
        }
      } catch (e) {
        console.error("Failed to load stored compare IDs", e);
      }
      setLoading(false);
    }
  }, [idsParam]);

  // 2. Remove college from comparison
  const handleRemove = (idToRemove: string) => {
    const idsArray = idsParam.split(",").map((id) => id.trim()).filter(Boolean);
    const updatedIds = idsArray.filter((id) => id !== idToRemove);

    // Update LocalStorage
    localStorage.setItem("cc_compare_ids", JSON.stringify(updatedIds));

    // Update URL query params - this triggers the useEffect fetch
    if (updatedIds.length > 0) {
      router.push(`/compare?ids=${updatedIds.join(",")}`);
    } else {
      router.push("/compare");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen">
      {/* Back Link */}
      <div className="mb-4">
        <Link
          href="/colleges"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Explore
        </Link>
      </div>

      {/* Title */}
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold text-slate-100 sm:text-4xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent flex items-center gap-2">
          <BarChart3 className="w-8 h-8 text-indigo-400" />
          Compare Colleges
        </h1>
        <p className="text-sm text-slate-400">
          Analyze and contrast top colleges side-by-side on placements, average fees, cutoffs, and courses.
        </p>
      </div>

      {/* Compare table wrapper */}
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorState message={error} onRetry={() => fetchComparison(idsParam)} />
      ) : colleges.length === 0 ? (
        <EmptyState
          title="No Colleges Selected"
          description="Select 2 or 3 colleges from the Explore listings to view a detailed side-by-side comparison matrix."
          actionLabel="Go Explore Colleges"
          onAction={() => router.push("/colleges")}
        />
      ) : (
        <div className="space-y-6">
          <CompareTable colleges={colleges} onRemove={handleRemove} />

          {/* Add more buttons if less than 3 */}
          {colleges.length < 3 && (
            <div className="flex justify-center py-4">
              <button
                onClick={() => router.push("/colleges")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-dashed border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-all text-sm font-semibold active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-indigo-400" />
                Add College to Compare (Slot {colleges.length + 1} of 3 Available)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<LoadingSpinner fullPage />}>
      <ComparePageContent />
    </Suspense>
  );
}
