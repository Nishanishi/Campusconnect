"use client";

import React, { useState } from "react";
import { Search, MapPin, Award, BookOpen, IndianRupee, RefreshCw } from "lucide-react";

export interface FilterState {
  q: string;
  location: string;
  course: string;
  feesRange: string;
  minRating: string;
}

interface SearchFilterBarProps {
  initialFilters: FilterState;
  onSearch: (filters: FilterState) => void;
}

export default function SearchFilterBar({
  initialFilters,
  onSearch,
}: SearchFilterBarProps) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleReset = () => {
    const cleared = {
      q: "",
      location: "",
      course: "",
      feesRange: "all",
      minRating: "0",
    };
    setFilters(cleared);
    onSearch(cleared);
  };

  const states = [
    { label: "All Regions", value: "" },
    { label: "Telangana", value: "Telangana" },
    { label: "Karnataka", value: "Karnataka" },
    { label: "Tamil Nadu", value: "Tamil Nadu" },
    { label: "Andhra Pradesh", value: "Andhra Pradesh" },
  ];

  const feesRanges = [
    { label: "Any Fees", value: "all" },
    { label: "Under ₹1,00,000 / yr", value: "under-1l" },
    { label: "₹1,00,000 - ₹2,50,000 / yr", value: "1l-2.5l" },
    { label: "₹2,50,000 - ₹4,00,000 / yr", value: "2.5l-4l" },
    { label: "Above ₹4,00,000 / yr", value: "above-4l" },
  ];

  const ratings = [
    { label: "Any Rating", value: "0" },
    { label: "4.0+ ★ Rating", value: "4.0" },
    { label: "4.3+ ★ Rating", value: "4.3" },
    { label: "4.5+ ★ Rating", value: "4.5" },
    { label: "4.8+ ★ Rating", value: "4.8" },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full border border-slate-900 bg-slate-950/60 p-6 rounded-2xl shadow-xl backdrop-blur-md space-y-4 mb-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {/* Name Search */}
        <div className="relative">
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">Search College</label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              name="q"
              value={filters.q}
              onChange={handleChange}
              placeholder="IIT Hyderabad..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Location Region */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">State / Region</label>
          <div className="relative">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <select
              name="location"
              value={filters.location}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 appearance-none cursor-pointer"
            >
              {states.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Course Filter */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">Preferred Course</label>
          <div className="relative">
            <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              name="course"
              value={filters.course}
              onChange={handleChange}
              placeholder="Computer Science..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Fees Bracket */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">Fees Bracket</label>
          <div className="relative">
            <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <select
              name="feesRange"
              value={filters.feesRange}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 appearance-none cursor-pointer"
            >
              {feesRanges.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Min Rating */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5">Minimum Rating</label>
          <div className="relative">
            <Award className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <select
              name="minRating"
              value={filters.minRating}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 appearance-none cursor-pointer"
            >
              {ratings.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Button Controls */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200 rounded-xl transition-all duration-200 active:scale-95 bg-slate-950"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset Filters
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl transition-all duration-200 active:scale-95 shadow-md shadow-indigo-500/10"
        >
          Search Colleges
        </button>
      </div>
    </form>
  );
}
