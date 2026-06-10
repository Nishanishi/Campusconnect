import React from "react";
import Link from "next/link";
import { MapPin, Star, Award, TrendingUp, IndianRupee } from "lucide-react";
import SavedButton from "./SavedButton";

export interface CollegeData {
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
}

interface CollegeCardProps {
  college: CollegeData;
  isCompared?: boolean;
  onCompareToggle?: (id: string) => void;
  compareDisabled?: boolean;
}

export default function CollegeCard({
  college,
  isCompared = false,
  onCompareToggle,
  compareDisabled = false,
}: CollegeCardProps) {
  // Format fees to INR Lakhs or thousands
  const formatFees = (value: number) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(2)} Lakh`;
    }
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-900 bg-slate-950 hover:border-slate-800 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/5 hover:-translate-y-1">
      {/* Save Button (Top Right Absolute) */}
      <div className="absolute top-4 right-4 z-10">
        <SavedButton collegeId={college.id} />
      </div>

      <Link href={`/colleges/${college.id}`} className="block">
        {/* Banner Image */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
          <img
            src={college.imageUrl}
            alt={college.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Rating Badge (Bottom Left overlay) */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-lg border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 text-xs font-bold backdrop-blur-md">
            <Star className="w-3.5 h-3.5 fill-yellow-500" />
            {college.rating.toFixed(1)}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-100 line-clamp-1 group-hover:text-indigo-400 transition-colors">
              {college.name}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-slate-400 text-xs">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>{college.location}, {college.state}</span>
            </div>
          </div>

          {/* Placement Stats Grid */}
          <div className="grid grid-cols-2 gap-3 p-3 rounded-xl border border-slate-900 bg-slate-900/40">
            <div>
              <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Average Lpa
              </span>
              <span className="text-sm font-bold text-slate-200 flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                {college.avgPackage} LPA
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Highest Lpa
              </span>
              <span className="text-sm font-bold text-slate-200">
                {college.highestPackage} LPA
              </span>
            </div>
          </div>

          {/* Key Info row */}
          <div className="flex justify-between items-center text-xs border-t border-slate-900 pt-3 text-slate-400">
            <div className="space-y-1">
              <span className="block text-[10px] text-slate-500">Annual Fees</span>
              <span className="font-semibold text-slate-300">
                {formatFees(college.fees)}/yr
              </span>
            </div>
            <div className="space-y-1 text-right">
              <span className="block text-[10px] text-slate-500">Placement %</span>
              <span className="font-semibold text-emerald-400">
                {college.placementRate}%
              </span>
            </div>
          </div>

          {/* Accepted Exams tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {college.examsAccepted.map((exam) => (
              <span
                key={exam}
                className="px-2 py-0.5 rounded-md border border-slate-800 bg-slate-900/80 text-[10px] font-bold text-indigo-400 uppercase tracking-wider"
              >
                {exam}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Compare Checkbox tray bottom */}
      {onCompareToggle && (
        <div className="flex items-center justify-between border-t border-slate-900 p-4 bg-slate-900/20">
          <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isCompared}
              disabled={compareDisabled && !isCompared}
              onChange={() => onCompareToggle(college.id)}
              className="h-4 w-4 rounded border-slate-800 bg-slate-900 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-950 focus:ring-offset-2 disabled:opacity-40 cursor-pointer"
            />
            <span>Compare College</span>
          </label>
          <Link
            href={`/colleges/${college.id}`}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Details →
          </Link>
        </div>
      )}
    </div>
  );
}
