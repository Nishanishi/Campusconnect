"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Heart, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import CollegeCard from "@/components/CollegeCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

export default function SavedCollegesPage() {
  const router = useRouter();
  const { user, loading: authLoading, savedCollegeIds } = useAuth();
  
  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSaved = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/saved");
      if (!res.ok) {
        throw new Error("Failed to fetch saved colleges");
      }
      const data = await res.json();
      if (data.success) {
        setColleges(data.data);
      } else {
        throw new Error(data.error || "An error occurred");
      }
    } catch (e: any) {
      setError(e.message || "Failed to retrieve your bookmarks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      if (user) {
        fetchSaved();
      } else {
        setLoading(false);
      }
    }
  }, [user, authLoading]);

  // Sync state reactively with global bookmarks
  useEffect(() => {
    setColleges((prev) => prev.filter((c) => savedCollegeIds.includes(c.id)));
  }, [savedCollegeIds]);

  // Loading Session status
  if (authLoading || (user && loading)) {
    return <LoadingSpinner fullPage />;
  }

  // Not Logged In Locked Page
  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center min-h-screen">
        <div className="border border-slate-900 bg-slate-950 p-8 rounded-2xl shadow-xl flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-xl scale-150" />
            <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 text-indigo-400">
              <Lock className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-100">Saved Colleges Protected</h3>
            <p className="text-sm text-slate-400">
              Please sign in or create an account to bookmarks colleges, rate institutions, and compare your choices.
            </p>
          </div>
          <button
            onClick={() => router.push("/login?redirect=/saved")}
            className="w-full flex items-center justify-center gap-1.5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl shadow-lg shadow-indigo-500/10 active:scale-98 transition-all cursor-pointer"
          >
            Sign In to Account
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen">
      {/* Title */}
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold text-slate-100 sm:text-4xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent flex items-center gap-2">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
          My Saved Colleges
        </h1>
        <p className="text-sm text-slate-400">
          Access your personal bookmarked institutions. Click on the heart to remove them from your list.
        </p>
      </div>

      {/* Colleges Grid */}
      {error ? (
        <ErrorState message={error} onRetry={fetchSaved} />
      ) : colleges.length === 0 ? (
        <EmptyState
          title="No Bookmarked Colleges"
          description="You haven't saved any colleges yet. Start exploring the list to save your top choices!"
          actionLabel="Explore All Colleges"
          onAction={() => router.push("/colleges")}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      )}
    </div>
  );
}
