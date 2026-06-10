import React from "react";
import Link from "next/link";
import { Compass, Mail, Shield, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-900 bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-600 text-white">
                <Compass className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-slate-100">
                CampusCompass
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Find, compare, and decide. Your ultimate companion in navigating through top engineering and technology colleges in India. Discover your future today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Features</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/colleges" className="hover:text-indigo-400 transition-colors">
                  Explore Colleges
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-indigo-400 transition-colors">
                  Compare Colleges
                </Link>
              </li>
              <li>
                <Link href="/predictor" className="hover:text-indigo-400 transition-colors">
                  Admission Predictor
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Contact */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Contact & Support</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span className="hover:text-slate-200 transition-colors">support@campuscompass.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                <span className="hover:text-slate-200 transition-colors">Privacy Policy</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-400" />
                <span className="hover:text-slate-200 transition-colors">All India Coverage</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-900 mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} CampusCompass. All rights reserved.</p>
          <p className="bg-gradient-to-r from-slate-400 to-slate-200 bg-clip-text text-transparent">
            Designed for excellence & engineering discoveries.
          </p>
        </div>
      </div>
    </footer>
  );
}
