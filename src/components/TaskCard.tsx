"use client";

import clsx from 'clsx';

import { Modals, StatusEnum, Task } from '@/lib/types';
import { useModal } from '@/providers/ModalProvider';

const STATUSES = {
  [StatusEnum.BACKLOG]: 'Backlog',
  [StatusEnum.IN_PROGRESS]: 'In Progress',
  [StatusEnum.DONE]: 'Done',
}

export default function TaskCard({ task }: { task: Task }) {
  const { openModal } = useModal();

  const handleEditTask = () => {
    // openModal(Modals.EDIT_TASK, task);
  };

  return (
    <div
      onClick={handleEditTask}
      className="block p-12 bg-card rounded-[16px] cursor-pointer"
    >
      <div className="flex justify-between items-start">
        <span
          className={clsx(
            "px-6 py-4 rounded-[20px] text-[10px] font-medium",
            {
              "bg-[#F6F6F6] text-[#707070]": task.status === StatusEnum.BACKLOG,
              "bg-[#DAFFEF] text-[#707070]": task.status === StatusEnum.IN_PROGRESS,
              "bg-[#FCECD3] text-[#707070]": task.status === StatusEnum.DONE
            }
          )}
        >
          {STATUSES[task.status]}
        </span>
      </div>
      <div className="flex flex-col gap-4 mb-12">
        <h3 className="mt-12 text-[14px] font-bold">{task.name}</h3>
        <span className="text-[#A8A8A8] text-[12px] font-normal tracking-[-0.18px]">{task.key}</span>
      </div>

      <p className="text-[12px] text-[#262626B2] font-normal line-clamp-3">
        {task.description}
      </p>

      {task.labels.length > 0 && (
        <>
          <div className="h-1 bg-[#EEEEEE] w-[100%] my-16" />
          <div className="flex flex-wrap gap-4">
            {task.labels.map(label => (
              <span
                key={label}
                className="text-[10px] px-6 py-4 bg-[#F6F6F6] text-[#707070] font-semibold rounded-[4px] capitalize"
              >
                {label}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
