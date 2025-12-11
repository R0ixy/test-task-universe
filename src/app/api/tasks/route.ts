import { NextResponse } from "next/server";
import { readTasks, writeTasks } from '@/lib/utils';

export async function GET() {
  const tasks = await readTasks();
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();
  const tasks = await readTasks();

  const exists = tasks.some(t => t.key === body.key);
  if (exists) {
    return NextResponse.json(
      { message: "Key must be unique" },
      { status: 409 }
    );
  }

  const newTask = { ...body, id: crypto.randomUUID() };
  const updated = [...tasks, newTask];
  await writeTasks(updated);

  return NextResponse.json(newTask);
}