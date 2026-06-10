"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BarChart3, Trash2 } from "lucide-react";
import SearchFilterBar, { FilterState } from "@/components/SearchFilterBar";
import CollegeCard from "@/components/CollegeCard";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";

export default function CollegesPage() {
  const router = useRouter();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    q: "",
    location: "",
    course: "",
    feesRange: "all",
    minRating: "0",
  });

  // Pagination State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Compare State
  const [compareIds, setCompareIds] = useState<string[]>([]);

  // 1. Sync Compare IDs from LocalStorage on Mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cc_compare_ids");
      if (stored) {
        setCompareIds(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load compare items", e);
    }
  }, []);

  // 2. Fetch Colleges when filters or page changes
  const fetchColleges = async (currentFilters: FilterState, currentPage: number) => {
    setLoading(true);
    setError(null);
    try {
      const queryParams = new URLSearchParams();
      if (currentFilters.q) queryParams.set("q", currentFilters.q);
      if (currentFilters.location) queryParams.set("location", currentFilters.location);
      if (currentFilters.course) queryParams.set("course", currentFilters.course);
      if (currentFilters.minRating && currentFilters.minRating !== "0") {
        queryParams.set("minRating", currentFilters.minRating);
      }

      // Handle fees range filter mapping
      if (currentFilters.feesRange && currentFilters.feesRange !== "all") {
        let min = "0";
        let max = "10000000";
        if (currentFilters.feesRange === "under-1l") {
          max = "100000";
        } else if (currentFilters.feesRange === "1l-2.5l") {
          min = "100000";
          max = "250000";
        } else if (currentFilters.feesRange === "2.5l-4l") {
          min = "250000";
          max = "400000";
        } else if (currentFilters.feesRange === "above-4l") {
          min = "400000";
        }
        queryParams.set("minFees", min);
        queryParams.set("maxFees", max);
      }

      queryParams.set("page", currentPage.toString());
      queryParams.set("limit", "9"); // 9 colleges per page

      const res = await fetch(`/api/colleges?${queryParams.toString()}`);
      if (!res.ok) {
        throw new Error("Failed to load colleges");
      }

      const data = await res.json();
      if (data.success) {
        setColleges(data.data);
        setTotalPages(data.pagination.totalPages);
        setTotalItems(data.pagination.total);
      } else {
        throw new Error(data.error || "An error occurred");
      }
    } catch (e: any) {
      setError(e.message || "Something went wrong while loading colleges.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges(filters, page);
  }, [page]);

  // 3. Search submit handler
  const handleSearch = (newFilters: FilterState) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page
    fetchColleges(newFilters, 1);
  };

  // 4. Comparison handler
  const handleCompareToggle = (id: string) => {
    let updated: string[] = [];
    if (compareIds.includes(id)) {
      updated = compareIds.filter((item) => item !== id);
    } else {
      if (compareIds.length >= 3) {
        alert("You can select a maximum of 3 colleges to compare.");
        return;
      }
      updated = [...compareIds, id];
    }
    setCompareIds(updated);
    localStorage.setItem("cc_compare_ids", JSON.stringify(updated));
  };

  const handleClearCompare = () => {
    setCompareIds([]);
    localStorage.removeItem("cc_compare_ids");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative min-h-screen">
      {/* Header title */}
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold text-slate-100 sm:text-4xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          Discover Engineering Colleges
        </h1>
        <p className="text-sm text-slate-400">
          Search, filter, and compare {totalItems > 0 ? `${totalItems} available` : "top Indian"} colleges by parameters that fit your goals.
        </p>
      </div>

      {/* Filter component */}
      <SearchFilterBar initialFilters={filters} onSearch={handleSearch} />

      {/* College grid list */}
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorState message={error} onRetry={() => fetchColleges(filters, page)} />
      ) : colleges.length === 0 ? (
        <EmptyState
          title="No Colleges Found"
          description="We couldn't find any colleges matching your search criteria. Try removing some filters or search for another term."
          actionLabel="Clear All Filters"
          onAction={() => handleSearch({
            q: "",
            location: "",
            course: "",
            feesRange: "all",
            minRating: "0",
          })}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {colleges.map((college: any) => (
              <CollegeCard
                key={college.id}
                college={college}
                isCompared={compareIds.includes(college.id)}
                onCompareToggle={handleCompareToggle}
                compareDisabled={compareIds.length >= 3}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(p) => setPage(p)}
          />
        </>
      )}

      {/* Floating Compare Tray at the bottom */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-[90%] max-w-2xl border border-indigo-500/20 bg-slate-950/90 backdrop-blur-lg px-6 py-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-sm font-bold text-slate-100">
                Compare Colleges ({compareIds.length}/3)
              </span>
              <span className="block text-xs text-slate-400 hidden sm:inline">
                Compare placements, annual fees, ratings side-by-side.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleClearCompare}
              className="p-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 hover:border-rose-500/10 active:scale-95 transition-all text-xs font-semibold cursor-pointer"
              title="Clear selection"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => router.push(`/compare?ids=${compareIds.join(",")}`)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-xs font-semibold shadow-lg shadow-indigo-500/15 hover:shadow-indigo-500/25 active:scale-95 transition-all cursor-pointer"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
