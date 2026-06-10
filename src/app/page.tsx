import React from "react";
import Link from "next/link";
import { Compass, Search, BarChart3, GraduationCap, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const stats = [
    { value: "20+", label: "Premier Colleges" },
    { value: "100%", label: "Verified Fees" },
    { value: "98%+", label: "Placement Success" },
    { value: "4+", label: "Entrance Exams" },
  ];

  const features = [
    {
      icon: <Search className="w-6 h-6 text-indigo-400" />,
      title: "Smart Discovery Filter",
      description: "Search colleges by name or instantly filter by state, fees, placement packages, ratings, and courses to find your perfect fit."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-indigo-400" />,
      title: "Side-by-Side Comparison",
      description: "Select up to 3 colleges and compare their financial costs, placement packages, student ratings, and course offerings in one view."
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-indigo-400" />,
      title: "Admissions Predictor",
      description: "Input your entrance exam (JEE, BITSAT, EAMCET, VITEEE) and rank, and immediately find colleges where your rank meets the cutoff requirements."
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[800px] h-[800px] rounded-full bg-violet-600/5 blur-[160px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-32 text-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Compass className="w-4 h-4 animate-spin-slow text-indigo-400" />
            Discover. Compare. Decided.
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-4xl mx-auto leading-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Your Ultimate Guide to Choosing the{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-indigo-500 bg-clip-text text-transparent">
              Right Engineering College
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 leading-relaxed">
            CampusCompass is a next-generation exploration platform that lists top Indian colleges. Track placements, compare fees side-by-side, and predict cutoff eligibility instantly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/colleges"
              className="flex items-center gap-1.5 px-8 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-95 group cursor-pointer"
            >
              Explore Colleges
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/predictor"
              className="px-8 py-3.5 text-sm font-semibold text-slate-300 hover:text-white rounded-xl border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all cursor-pointer"
            >
              Predict Admissions
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 border-t border-slate-900">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-6 border border-slate-900/60 bg-slate-950/40 rounded-2xl backdrop-blur-md">
              <span className="block text-3xl font-extrabold text-white bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-xs uppercase font-bold text-slate-500 tracking-wider mt-1.5 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Engineered to Help Students Succeed
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Cut down hours of searching. CampusCompass coordinates verified data directly, so you can make informed decisions in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col p-8 rounded-2xl border border-slate-900 bg-slate-950/60 hover:border-slate-800 hover:bg-slate-950 transition-all group"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 text-indigo-400 mb-6 group-hover:scale-105 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-200 mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 mb-20">
        <div className="relative rounded-3xl border border-indigo-500/10 bg-gradient-to-tr from-slate-950 to-indigo-950/20 p-8 md:p-16 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute inset-0 bg-indigo-500/5 blur-3xl pointer-events-none" />
          
          <div className="space-y-4 max-w-lg relative">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Save Your Favorite Colleges
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Create a free account to bookmarks colleges, save your search settings, and review colleges you are planning to attend.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Free to sign up and explore
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Save/unsave colleges instantly
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-[200px] w-full md:w-auto relative shrink-0">
            <Link
              href="/signup"
              className="flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl transition-all shadow-md hover:shadow-indigo-500/15 text-center active:scale-95 cursor-pointer"
            >
              Sign Up Now
            </Link>
            <Link
              href="/login"
              className="flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-slate-300 hover:text-white rounded-xl border border-slate-800 hover:bg-slate-900 transition-all text-center cursor-pointer"
            >
              Login to Profile
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

