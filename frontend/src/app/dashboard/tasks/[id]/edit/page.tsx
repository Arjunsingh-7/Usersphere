'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getTask, updateTask } from '@/lib/api';
import type { Task } from '@/lib/api';

export default function EditTaskPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('todo');
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getTask(id).then(({ data, error }) => {
      if (data?.task) {
        setTitle(data.task.title);
        setDescription(data.task.description || '');
        setStatus(data.task.status);
      }
      setLoading(false);
    });
  }, [id]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Title is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setSubmitting(true);
    const { data, error } = await updateTask(id, {
      title: title.trim(),
      description: description.trim() || undefined,
      status,
    });
    setSubmitting(false);
    if (error) {
      setServerError(error.message || 'Update failed');
      return;
    }
    if (data?.task) {
      router.push(`/dashboard/tasks/${id}`);
      router.refresh();
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-sky-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <Link href={`/dashboard/tasks/${id}`} className="text-sky-600 font-medium hover:underline text-sm mb-4 inline-block">
        ← Back to task
      </Link>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Edit task</h1>
      <div className="bg-white rounded-xl shadow border border-slate-200 p-6 max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {serverError && (
            <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{serverError}</div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
            />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none bg-white"
            >
              <option value="todo">Todo</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700 disabled:opacity-50 transition"
            >
              {submitting ? 'Saving…' : 'Save changes'}
            </button>
            <Link
              href={`/dashboard/tasks/${id}`}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
