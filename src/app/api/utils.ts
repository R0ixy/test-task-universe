import fs from "fs/promises";
import path from "path";
import { Task } from '@/lib/types';

const filePath = path.join(process.cwd(), "data", "tasks.json");

export async function readTasks(): Promise<Task[]> {
  const data = await fs.readFile(filePath, "utf8");
  return JSON.parse(data).tasks;
}

export async function writeTasks(tasks: Task[]) {
  await fs.writeFile(filePath, JSON.stringify({ tasks }, null, 2));
}
