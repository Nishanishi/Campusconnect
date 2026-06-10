"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";

interface SavedButtonProps {
  collegeId: string;
  className?: string;
  showText?: boolean;
}

export default function SavedButton({
  collegeId,
  className = "",
  showText = false,
}: SavedButtonProps) {
  const { user, savedCollegeIds, saveCollege, unsaveCollege } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  const isSaved = savedCollegeIds.includes(collegeId);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      // Redirect to login page if guest
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (loading) return;

    setLoading(true);
    try {
      if (isSaved) {
        await unsaveCollege(collegeId);
      } else {
        await saveCollege(collegeId);
      }
    } catch (err) {
      console.error("Failed to toggle saved college:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 active:scale-95 ${
        isSaved
          ? "bg-rose-500/10 text-rose-500 border border-rose-500/30 hover:bg-rose-500/20"
          : "bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800"
      } ${showText ? "px-4 py-2 text-sm font-semibold" : "p-2.5"} ${className}`}
      aria-label={isSaved ? "Unsave college" : "Save college"}
    >
      <Heart
        className={`w-5 h-5 transition-transform duration-200 ${
          isSaved ? "fill-rose-500 scale-110" : "scale-100 group-hover:scale-110"
        } ${loading ? "animate-pulse" : ""}`}
      />
      {showText && (
        <span className="text-xs md:text-sm">
          {isSaved ? "Saved" : "Save College"}
        </span>
      )}
    </button>
  );
}
