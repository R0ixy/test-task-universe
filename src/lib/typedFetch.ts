import { ApiError } from '@/lib/types';

export const apiFetch = async<T>(url: string, options?: RequestInit): Promise<T> => {
  const res = await fetch(url, options);

  if (!res.ok) {
    let message = 'Something went wrong';
    try {
      const err = await res.json();
      message = err?.message ?? message;
    } catch {}

    throw {
      message,
      status: res.status,
    } as ApiError;
  }

  return res.json() as Promise<T>;
}
