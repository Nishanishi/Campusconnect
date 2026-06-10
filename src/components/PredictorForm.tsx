"use client";

import React, { useState } from "react";
import { BookOpen, Trophy, ArrowRight, AlertCircle } from "lucide-react";

interface PredictorFormProps {
  onSubmit: (exam: string, rank: number) => void;
  loading: boolean;
}

export default function PredictorForm({ onSubmit, loading }: PredictorFormProps) {
  const [exam, setExam] = useState("JEE");
  const [rankInput, setRankInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const exams = [
    { name: "JEE Main / Advanced", value: "JEE" },
    { name: "TS EAMCET", value: "EAMCET" },
    { name: "BITSAT", value: "BITSAT" },
    { name: "VITEEE", value: "VITEEE" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!rankInput) {
      setError("Please enter your rank");
      return;
    }

    const rank = parseInt(rankInput, 10);
    if (isNaN(rank) || rank <= 0) {
      setError("Please enter a valid positive rank number");
      return;
    }

    onSubmit(exam, rank);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-lg mx-auto border border-slate-900 bg-slate-950 p-6 md:p-8 rounded-2xl shadow-xl space-y-6"
    >
      <div className="text-center space-y-2 mb-2">
        <h2 className="text-xl md:text-2xl font-bold text-slate-100 bg-gradient-to-r from-indigo-400 to-violet-300 bg-clip-text text-transparent">
          College Admission Predictor
        </h2>
        <p className="text-xs md:text-sm text-slate-400">
          Enter your entrance exam and rank to find which top Indian colleges you qualify for.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3.5 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 text-xs md:text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Exam Selection */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Select Entrance Exam
        </label>
        <div className="relative">
          <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <select
            value={exam}
            onChange={(e) => setExam(e.target.value)}
            disabled={loading}
            className="w-full pl-11 pr-4 py-3 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl text-sm md:text-base focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 appearance-none cursor-pointer disabled:opacity-55"
          >
            {exams.map((ex) => (
              <option key={ex.value} value={ex.value}>
                {ex.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Rank Input */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Enter Your General Rank
        </label>
        <div className="relative">
          <Trophy className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="number"
            min="1"
            value={rankInput}
            onChange={(e) => setRankInput(e.target.value)}
            disabled={loading}
            placeholder="e.g. 5000"
            className="w-full pl-11 pr-4 py-3 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 rounded-xl text-sm md:text-base focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none disabled:opacity-55"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl shadow-lg shadow-indigo-500/10 active:scale-98 transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
      >
        {loading ? "Finding Matches..." : "Predict Colleges"}
        {!loading && <ArrowRight className="w-4 h-4" />}
      </button>
    </form>
  );
}
