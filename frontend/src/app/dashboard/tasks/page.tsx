'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTasks, deleteTask, type Task } from '@/lib/api';

const STATUS_OPTIONS = ['', 'todo', 'in_progress', 'done'];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchTasks = () => {
    setLoading(true);
    setError('');
    getTasks({ search: search || undefined, status: statusFilter || undefined })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else if (data?.tasks) setTasks(data.tasks);
        setLoading(false);
      });
  };

  useEffect(() => {
    const t = setTimeout(fetchTasks, 300);
    return () => clearTimeout(t);
  }, [search, statusFilter]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this task?')) return;
    setDeletingId(id);
    const { error } = await deleteTask(id);
    setDeletingId(null);
    if (!error) fetchTasks();
    else setError(error.message);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Tasks</h1>
        <Link
          href="/dashboard/tasks/new"
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700 transition w-fit"
        >
          New task
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="search"
          placeholder="Search tasks…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none bg-white min-w-[140px]"
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.filter(Boolean).map((s) => (
            <option key={s} value={s}>
              {s.replace('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin w-8 h-8 border-2 border-sky-600 border-t-transparent rounded-full" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-600">
          No tasks found. Create one from the button above.
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task._id}
              className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 flex-1">
                <Link
                  href={`/dashboard/tasks/${task._id}`}
                  className="font-medium text-slate-800 hover:text-sky-600 truncate block"
                >
                  {task.title}
                </Link>
                {task.description && (
                  <p className="text-sm text-slate-500 truncate mt-0.5">{task.description}</p>
                )}
                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  {task.status}
                </span>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href={`/dashboard/tasks/${task._id}/edit`}
                  className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(task._id)}
                  disabled={deletingId === task._id}
                  className="px-3 py-1.5 text-sm rounded-lg border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  {deletingId === task._id ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
