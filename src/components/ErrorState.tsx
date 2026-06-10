import React from "react";
import { AlertCircle } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  title = "Something went wrong",
  message,
  retryLabel = "Try Again",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 rounded-2xl border border-rose-500/20 bg-rose-500/5 backdrop-blur-sm shadow-xl max-w-md mx-auto my-8">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-rose-500/20 rounded-full blur-xl scale-150 animate-pulse" />
        <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-950 border border-rose-500/30 text-rose-400">
          <AlertCircle className="w-8 h-8" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-rose-200 mb-2">{title}</h3>
      <p className="text-sm text-slate-400 mb-6 leading-relaxed max-w-sm">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 rounded-xl transition-all duration-200 active:scale-95 shadow-md"
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}
