"use client";

import { useQuery } from "@tanstack/react-query";

import StatusColumn from "@/components/StatusColumn";
import { Task, StatusEnum } from '@/lib/types';

export default function TaskBoard({ initialTasks }: { initialTasks: Task[] }) {
  const { data: tasks } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => fetch("/api/tasks").then(r => r.json()),
    initialData: initialTasks
  });

  const backlog = tasks.filter((t: Task) => t.status === StatusEnum.BACKLOG);
  const inProgress = tasks.filter((t: Task) => t.status === StatusEnum.IN_PROGRESS);
  const done = tasks.filter((t: Task) => t.status === StatusEnum.DONE);

  const handleCreateTask = () => {

  };

  return (
    <div>
      <div className="flex justify-end items-center">
        <div
          onClick={handleCreateTask}
          className="rounded-full w-150 h-36 mb-20 bg-accent flex justify-center items-center cursor-pointer text-button"
        >
          <span>Create Task</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-12">
        <StatusColumn title="Backlog" tasks={backlog} />
        <StatusColumn title="In Progress" tasks={inProgress} />
        <StatusColumn title="Done" tasks={done} />
      </div>
    </div>
  );
}
