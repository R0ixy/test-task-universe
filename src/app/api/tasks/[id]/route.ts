import { NextRequest, NextResponse } from 'next/server';

import { Params } from '@/lib/types';
import { readTasks, writeTasks } from '@/lib/utils';

export async function PUT(req: NextRequest, { params }: { params: Params }) {
  const body = await req.json();
  const tasks = await readTasks();
  const { id } = await params;

  const idx = tasks.findIndex(t => t.id === id);

  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  tasks[idx] = { ...tasks[idx], ...body };
  await writeTasks(tasks);

  return NextResponse.json(tasks[idx]);
}