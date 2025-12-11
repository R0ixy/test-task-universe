import fs from 'fs/promises';
import path from 'path';
import { Task } from '@/lib/types';

const filePath = path.join(process.cwd(), 'data', 'tasks.json');

export const readTasks = async(): Promise<Task[]> => {
  const data = await fs.readFile(filePath, 'utf8');
  return JSON.parse(data).tasks;
}

export const writeTasks = async(tasks: Task[]) => {
  await fs.writeFile(filePath, JSON.stringify({ tasks }, null, 2));
}
