'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getTask, deleteTask } from '@/lib/api';
import type { Task } from '@/lib/api';

export default function TaskDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getTask(id).then(({ data, error }) => {
      if (error) setError(error.message);
      else if (data?.task) setTask(data.task);
      setLoading(false);
    });
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this task?')) return;
    setDeleting(true);
    const { error } = await deleteTask(id);
    setDeleting(false);
    if (!error) router.push('/dashboard/tasks');
    else setError(error.message);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-sky-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !task) {
    return (
      <div>
        <Link href="/dashboard/tasks" className="text-sky-600 font-medium hover:underline text-sm mb-4 inline-block">
          ← Back to tasks
        </Link>
        <div className="p-4 rounded-lg bg-red-50 text-red-700">{error || 'Task not found'}</div>
      </div>
    );
  }

  return (
    <div>
      <Link href="/dashboard/tasks" className="text-sky-600 font-medium hover:underline text-sm mb-4 inline-block">
        ← Back to tasks
      </Link>
      <div className="bg-white rounded-xl shadow border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold text-slate-800">{task.title}</h1>
          <span className="inline-block px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-700">
            {task.status}
          </span>
        </div>
        {task.description && <p className="text-slate-600 whitespace-pre-wrap mb-6">{task.description}</p>}
        <p className="text-xs text-slate-400 mb-6">
          Updated {new Date(task.updatedAt).toLocaleString()}
        </p>
        <div className="flex gap-3">
          <Link
            href={`/dashboard/tasks/${id}/edit`}
            className="px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-4 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-50"
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
