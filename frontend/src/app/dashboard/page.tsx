'use client';

import { useAuth } from '@/components/AuthProvider';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Dashboard</h1>
      <div className="bg-white rounded-xl shadow border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-slate-700 mb-2">Your profile</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          <dt className="text-slate-500">Name</dt>
          <dd className="font-medium text-slate-800">{user?.name}</dd>
          <dt className="text-slate-500">Email</dt>
          <dd className="font-medium text-slate-800">{user?.email}</dd>
        </dl>
        <Link
          href="/dashboard/profile"
          className="inline-block mt-4 text-sky-600 font-medium hover:underline text-sm"
        >
          Edit profile →
        </Link>
      </div>
      <div className="bg-white rounded-xl shadow border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-700 mb-2">Tasks</h2>
        <p className="text-slate-600 text-sm mb-4">Create and manage your tasks.</p>
        <Link
          href="/dashboard/tasks"
          className="inline-flex items-center px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700 transition"
        >
          Go to Tasks
        </Link>
      </div>
    </div>
  );
}
