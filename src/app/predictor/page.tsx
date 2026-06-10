"use client";

import React, { useState } from "react";
import { GraduationCap, Award, CheckCircle2, TrendingUp, IndianRupee, MapPin } from "lucide-react";
import PredictorForm from "@/components/PredictorForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorState from "@/components/ErrorState";
import SavedButton from "@/components/SavedButton";
import Link from "next/link";

export default function PredictorPage() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);
  const [userRank, setUserRank] = useState<number | null>(null);
  const [userExam, setUserExam] = useState<string>("");

  const handlePredictSubmit = async (exam: string, rank: number) => {
    setLoading(true);
    setError(null);
    setUserRank(rank);
    setUserExam(exam);

    try {
      const res = await fetch("/api/predictor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exam, rank }),
      });

      if (!res.ok) {
        throw new Error("Admissions prediction lookup failed");
      }

      const data = await res.json();
      if (data.success) {
        setResults(data.data);
        setSearched(true);
      } else {
        throw new Error(data.error || "An error occurred");
      }
    } catch (e: any) {
      setError(e.message || "Failed to parse prediction recommendations.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const formatFees = (value: number) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(2)} Lakh`;
    }
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen">
      {/* Title */}
      <div className="text-center space-y-2 mb-10">
        <h1 className="text-3xl font-extrabold text-slate-100 sm:text-4xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
          <GraduationCap className="w-9 h-9 text-indigo-400" />
          Rank-Based Admission Predictor
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto">
          Predict your admission chances in top engineering colleges using historic cutoff ranks. Enter your details below to query matches.
        </p>
      </div>

      <div className="space-y-12">
        {/* Form Container */}
        <PredictorForm onSubmit={handlePredictSubmit} loading={loading} />

        {/* Results Container */}
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorState message={error} onRetry={() => handlePredictSubmit(userExam, userRank || 0)} />
        ) : searched ? (
          <div className="space-y-6">
            <div className="border-t border-slate-900 pt-8 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-200">
                Prediction Results ({results.length} colleges match your rank)
              </h3>
              {userRank !== null && (
                <span className="text-xs bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg font-medium">
                  Query: <strong className="text-indigo-400 font-bold">{userExam}</strong> | Rank: <strong className="text-indigo-400 font-bold">{userRank.toLocaleString()}</strong>
                </span>
              )}
            </div>

            {results.length === 0 ? (
              <div className="text-center py-16 border border-slate-900 bg-slate-950/20 p-8 rounded-2xl max-w-lg mx-auto">
                <p className="text-slate-400 text-sm mb-4">
                  No colleges found with a cutoff rank higher than or equal to <strong className="text-white">{userRank?.toLocaleString()}</strong> for the exam <strong className="text-white">{userExam}</strong>.
                </p>
                <span className="text-xs text-slate-500 block">
                  Tip: Cutoffs are highly competitive. Try searching with a different exam, or view all listings.
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((college) => (
                  <div
                    key={college.id}
                    className="group border border-slate-900 hover:border-slate-800 bg-slate-950 rounded-2xl overflow-hidden p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex gap-4">
                      {/* Image Thumbnail */}
                      <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-900 shrink-0">
                        <img
                          src={college.imageUrl}
                          alt={college.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Heading info */}
                      <div className="space-y-1 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`/colleges/${college.id}`} className="font-bold text-slate-100 hover:text-indigo-400 transition-colors line-clamp-1">
                            {college.name}
                          </Link>
                          <SavedButton collegeId={college.id} className="p-1.5" />
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-400">
                          <MapPin className="w-3 h-3 text-indigo-400" />
                          <span>{college.location}, {college.state}</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <span className="text-xs font-bold text-yellow-400 flex items-center gap-0.5">
                            ★ {college.rating.toFixed(1)}
                          </span>
                          <span className="text-slate-700 text-xs">|</span>
                          <span className="text-xs text-slate-400">{college.placementRate}% placement rate</span>
                        </div>
                      </div>
                    </div>

                    {/* Cutoff Match Visualizer */}
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-xs text-slate-300">
                      <div className="space-y-1">
                        <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                          College Cutoff
                        </span>
                        <span className="font-bold text-slate-200 text-sm">
                          ≤ {college.cutoffRank.toLocaleString()}
                        </span>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                          Your Rank
                        </span>
                        <span className="font-bold text-indigo-400 text-sm flex items-center justify-end gap-1">
                          <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                          {userRank?.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Placement highlight footer */}
                    <div className="flex items-center justify-between text-xs border-t border-slate-900/60 pt-3 text-slate-400">
                      <div>
                        <span className="block text-[10px] text-slate-500">Average LPA</span>
                        <span className="font-bold text-slate-200 flex items-center gap-0.5 mt-0.5">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                          {college.avgPackage} LPA
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] text-slate-500">Annual Tuition</span>
                        <span className="font-semibold text-slate-200 block mt-0.5">
                          {formatFees(college.fees)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 border border-slate-900 border-dashed rounded-2xl max-w-xl mx-auto flex flex-col items-center justify-center p-8 bg-slate-950/20">
            <Award className="w-10 h-10 text-slate-600 mb-4 animate-pulse" />
            <h4 className="font-bold text-slate-300 mb-1">Your results will appear here</h4>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              Use the form above to choose your entrance exam and input your scorecard general rank to begin evaluation.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
