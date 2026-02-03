'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { useEffect } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = '/login';
    }
  }, [user, loading]);

  // Show dashboard as soon as we have user (e.g. from signup/login); only show loading when we have token but no user yet
  if (loading && !user) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-sky-600 border-t-transparent rounded-full" />
      </main>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <nav className="flex gap-4">
            <Link
              href="/dashboard"
              className={`font-medium ${pathname === '/dashboard' ? 'text-sky-600' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/tasks"
              className={`font-medium ${pathname.startsWith('/dashboard/tasks') ? 'text-sky-600' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Tasks
            </Link>
            <Link
              href="/dashboard/profile"
              className={`font-medium ${pathname === '/dashboard/profile' ? 'text-sky-600' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Profile
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">{user.email}</span>
            <button
              onClick={async () => {
              await logout();
              window.location.href = '/';
              }}
              className="text-sm font-medium text-slate-600 hover:text-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
