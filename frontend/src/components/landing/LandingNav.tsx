'use client';

import Link from 'next/link';
import { useState } from 'react';

export function LandingNav() {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="flex -space-x-1.5">
            <span className="w-3 h-3 rounded-sm bg-teal-400" />
            <span className="w-3 h-3 rounded-sm bg-indigo-500" />
            <span className="w-3 h-3 rounded-sm bg-violet-500" />
            <span className="w-3 h-3 rounded-sm bg-pink-400" />
          </div>
          <span className="font-semibold text-slate-800 text-lg">TaskHarbor</span>
        </Link>

        {/* Right: Login + Sign Up */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-slate-600 hover:text-violet-600 transition"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 transition shadow-sm shadow-violet-200"
          >
            Sign Up
          </Link>
          <button
            type="button"
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-2">
          <Link href="/" className="py-2 font-medium text-slate-800" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="#about" className="py-2 text-slate-600" onClick={() => setMobileOpen(false)}>About</Link>
          <Link href="#features" className="py-2 text-slate-600" onClick={() => setMobileOpen(false)}>Features</Link>
          <Link href="#testimonial" className="py-2 text-slate-600" onClick={() => setMobileOpen(false)}>Testimonial</Link>
          <Link href="#pricing" className="py-2 text-slate-600" onClick={() => setMobileOpen(false)}>Pricing</Link>
          <Link href="/login" className="py-2 text-slate-600" onClick={() => setMobileOpen(false)}>Login</Link>
          <Link href="/signup" className="py-3 mt-2 text-center rounded-full bg-violet-600 text-white font-medium" onClick={() => setMobileOpen(false)}>Sign Up</Link>
        </div>
      )}
    </header>
  );
}
