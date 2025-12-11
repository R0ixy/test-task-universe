import { Task } from "@/lib/types";

import TaskCard from "./TaskCard";

interface Props {
  title: string;
  tasks: Task[] | undefined;
}

const StatusColumn = ({ title, tasks }: Props)=> {
  return (
    <div className="bg-column px-12 pb-16 rounded-lg">
      <h2 className="text-[16px] my-16 ml-4 font-bold">{title}</h2>
      <div className="flex flex-col gap-16">
        {tasks?.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}

        {!tasks || tasks?.length === 0 && (
          <p className="text-neutral-500 text-sm italic">No tasks</p>
        )}
      </div>
    </div>
  );
}

export default StatusColumn;
