import { NextRequest, NextResponse } from 'next/server';

import { Params } from '@/lib/types';

import { readTasks, writeTasks } from '../../utils';

export async function PUT(req: NextRequest, { params }: { params: Params }) {
  const body = await req.json();
  const tasks = await readTasks();
  const { id } = await params;

  const idx = tasks.findIndex(t => t.id === id);

  if (idx === -1) return NextResponse.json({ message: "Not found" }, { status: 404 });

  tasks[idx] = { ...tasks[idx], ...body };
  await writeTasks(tasks);

  return NextResponse.json(tasks[idx]);
}

export async function DELETE(_: never, { params }: { params: Params }) {
  const tasks = await readTasks();
  const { id } = await params;
  const task = tasks.find(t => t.id === id);

  if (!task) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (task.status === "in_progress") {
    return NextResponse.json(
      { message: "Cannot delete task in progress" },
      { status: 409 }
    );
  }

  const updated = tasks.filter(t => t.id !== id);
  await writeTasks(updated);

  return NextResponse.json({ success: true, id: task.id });
}