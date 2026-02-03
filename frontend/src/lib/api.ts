const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export type ApiError = { success: false; error: { message: string; field?: string } };

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

export async function api<T>(
  path: string,
  options: RequestInit = {}
): Promise<{ data?: T; error?: ApiError['error'] }> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { error: json.error || { message: 'Request failed' } };
  }
  return { data: json.data ?? json };
}

// Auth
export async function signup(email: string, password: string, name: string) {
  return api<{ user: { id: string; email: string; name: string }; token: string }>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
}

export async function login(email: string, password: string) {
  return api<{ user: { id: string; email: string; name: string }; token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

// Profile
export async function getProfile() {
  return api<{ user: { id: string; email: string; name: string } }>('/me');
}

export async function updateProfile(data: { name?: string; email?: string }) {
  return api<{ user: { id: string; email: string; name: string } }>('/me', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// Tasks
export type Task = { _id: string; title: string; description: string; status: string; createdAt: string; updatedAt: string };

export async function getTasks(params?: { status?: string; search?: string }) {
  const q = new URLSearchParams();
  if (params?.status) q.set('status', params.status);
  if (params?.search) q.set('search', params.search);
  const query = q.toString() ? `?${q.toString()}` : '';
  return api<{ tasks: Task[] }>(`/tasks${query}`);
}

export async function getTask(id: string) {
  return api<{ task: Task }>(`/tasks/${id}`);
}

export async function createTask(data: { title: string; description?: string; status?: string }) {
  return api<{ task: Task }>('/tasks', { method: 'POST', body: JSON.stringify(data) });
}

export async function updateTask(id: string, data: { title?: string; description?: string; status?: string }) {
  return api<{ task: Task }>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}

export async function deleteTask(id: string) {
  return api<{ message: string }>(`/tasks/${id}`, { method: 'DELETE' });
}
