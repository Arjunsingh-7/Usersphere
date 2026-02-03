'use client';

import { useAuth } from '@/components/AuthProvider';
import { useEffect } from 'react';
import { LandingNav } from './LandingNav';
import { HeroSection } from './HeroSection';
// import { DashboardLayout } from 'C:\Users/arjun/Downloads/auth-dashboard-app/frontend/src/app/dashboard/layout.tsx';

export function LandingPageClient() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      window.location.href = '/dashboard';
      return;
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="animate-spin w-8 h-8 border-2 border-violet-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 antialiased">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.12),rgba(99,102,241,0.06),transparent)] pointer-events-none" />
      <div className="relative">
        <LandingNav />
        <HeroSection />
       
      </div>
    </div>
  );
}


