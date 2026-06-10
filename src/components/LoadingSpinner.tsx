import React from "react";

interface LoadingSpinnerProps {
  fullPage?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function LoadingSpinner({ fullPage = false, size = "md" }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    md: "w-12 h-12 border-4",
    lg: "w-16 h-16 border-4",
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative flex items-center justify-center">
        {/* Glow backdrop */}
        <div className={`absolute rounded-full bg-indigo-500/10 blur-xl ${
          size === "sm" ? "w-12 h-12" : size === "md" ? "w-24 h-24" : "w-32 h-32"
        }`} />
        {/* Spinner ring */}
        <div
          className={`animate-spin rounded-full border-t-indigo-500 border-r-violet-600 border-b-transparent border-l-transparent ${sizeClasses[size]}`}
        />
      </div>
      {size !== "sm" && (
        <p className="text-sm font-medium bg-gradient-to-r from-slate-400 to-slate-200 bg-clip-text text-transparent animate-pulse">
          Loading CampusCompass...
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
        {spinner}
      </div>
    );
  }

  return <div className="flex items-center justify-center py-12 w-full">{spinner}</div>;
}
