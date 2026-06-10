import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-10 mb-6 w-full">
      {/* Prev Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center justify-center p-2 rounded-xl border border-slate-900 bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-900 disabled:opacity-40 disabled:hover:bg-slate-950 disabled:hover:text-slate-400 transition-all cursor-pointer disabled:cursor-not-allowed"
        aria-label="Previous Page"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Pages list */}
      <div className="flex items-center gap-1.5">
        {pages.map((p) => {
          const isSelected = p === currentPage;
          return (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`w-10 h-10 text-sm font-semibold rounded-xl transition-all ${
                isSelected
                  ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/10"
                  : "border border-slate-900 bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center justify-center p-2 rounded-xl border border-slate-900 bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-900 disabled:opacity-40 disabled:hover:bg-slate-950 disabled:hover:text-slate-400 transition-all cursor-pointer disabled:cursor-not-allowed"
        aria-label="Next Page"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
