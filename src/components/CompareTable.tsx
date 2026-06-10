"use client";

import React from "react";
import Link from "next/link";
import { Star, Trash2, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import SavedButton from "./SavedButton";

export interface CompareCollegeData {
  id: string;
  name: string;
  location: string;
  state: string;
  fees: number;
  rating: number;
  avgPackage: number;
  highestPackage: number;
  placementRate: number;
  imageUrl: string;
  examsAccepted: string[];
  cutoffRank: number;
  courses: Array<{ name: string; fees: number; duration: string }>;
  reviews: Array<{ rating: number; comment: string; author: string }>;
}

interface CompareTableProps {
  colleges: CompareCollegeData[];
  onRemove: (id: string) => void;
}

export default function CompareTable({ colleges, onRemove }: CompareTableProps) {
  if (colleges.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        No colleges selected for comparison. Add colleges from the explore page.
      </div>
    );
  }

  const formatFees = (value: number) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(2)} Lakh`;
    }
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-900 bg-slate-950/40 backdrop-blur-md">
      <table className="w-full min-w-[640px] text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-900 bg-slate-950">
            <th className="p-5 w-[200px] text-sm font-semibold text-slate-400 bg-slate-950">Comparison Metric</th>
            {colleges.map((college) => (
              <th key={college.id} className="p-5 text-sm font-semibold text-slate-100 relative min-w-[220px]">
                <button
                  onClick={() => onRemove(college.id)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg border border-slate-800 text-slate-500 hover:text-rose-400 hover:border-rose-500/20 hover:bg-rose-500/5 transition-colors cursor-pointer"
                  title="Remove from comparison"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex flex-col gap-2 mt-4">
                  <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900">
                    <img
                      src={college.imageUrl}
                      alt={college.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex justify-between items-start mt-2">
                    <Link href={`/colleges/${college.id}`} className="hover:text-indigo-400 transition-colors font-bold text-base line-clamp-2 pr-4">
                      {college.name}
                    </Link>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <SavedButton collegeId={college.id} showText className="py-1 px-2 h-7" />
                  </div>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-900 text-sm">
          {/* Location */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Location</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-200">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>{college.location}, {college.state}</span>
                </div>
              </td>
            ))}
          </tr>

          {/* Rating */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Overall Rating</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5">
                <div className="flex items-center gap-1 text-yellow-400 font-bold">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  <span>{college.rating.toFixed(1)} / 5.0</span>
                </div>
              </td>
            ))}
          </tr>

          {/* Avg Package */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Average Package</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-100 font-bold text-base">
                {college.avgPackage} LPA
              </td>
            ))}
          </tr>

          {/* Highest Package */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Highest Package</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-100 font-semibold">
                {college.highestPackage} LPA
              </td>
            ))}
          </tr>

          {/* Placement Rate */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Placement Rate</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-200">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {college.placementRate}% Placed
                </span>
              </td>
            ))}
          </tr>

          {/* Fees */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Annual Fees</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-200 font-medium">
                {formatFees(college.fees)} / yr
              </td>
            ))}
          </tr>

          {/* Cutoff Rank */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Cutoff Rank (Gen)</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-200">
                {college.cutoffRank.toLocaleString()}
              </td>
            ))}
          </tr>

          {/* Exams Accepted */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Exams Accepted</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5">
                <div className="flex flex-wrap gap-1">
                  {college.examsAccepted.map((exam) => (
                    <span
                      key={exam}
                      className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-indigo-400 uppercase tracking-wider"
                    >
                      {exam}
                    </span>
                  ))}
                </div>
              </td>
            ))}
          </tr>

          {/* Courses */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Offered Courses</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-300">
                <ul className="list-disc list-inside space-y-1 text-xs">
                  {college.courses?.map((crs, idx) => (
                    <li key={idx} className="truncate max-w-[240px]" title={crs.name}>
                      {crs.name}
                    </li>
                  )) || <li>N/A</li>}
                </ul>
              </td>
            ))}
          </tr>

          {/* User Reviews */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Student Reviews</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5 text-slate-400">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-300">
                    ({college.reviews?.length || 0} reviews)
                  </span>
                  {college.reviews && college.reviews.length > 0 ? (
                    <div className="p-2.5 rounded-lg border border-slate-900 bg-slate-900/40 text-xs italic line-clamp-3">
                      "{college.reviews[0].comment}"
                      <span className="block not-italic text-[10px] text-slate-500 mt-1.5 font-medium">
                        — By {college.reviews[0].author}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-500 italic block">No reviews written yet</span>
                  )}
                </div>
              </td>
            ))}
          </tr>

          {/* Actions Link */}
          <tr>
            <td className="p-5 font-semibold text-slate-400 bg-slate-950/30">Action</td>
            {colleges.map((college) => (
              <td key={college.id} className="p-5">
                <Link
                  href={`/colleges/${college.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-400 hover:text-indigo-300 hover:underline"
                >
                  View Details
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
