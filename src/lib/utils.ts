import { Task } from '@/lib/types';

export const getTasks = async(): Promise<Task[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/tasks`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
};
