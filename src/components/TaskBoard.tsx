'use client';

import { useQuery } from '@tanstack/react-query';

import StatusColumn from '@/components/StatusColumn';
import { Task, StatusEnum, Modals } from '@/lib/types';
import { useModal } from '@/providers/ModalProvider';
import { getTasks } from '@/lib/utils';

const TaskBoard = () => {
  const { openModal } = useModal();

  const { data: tasks } = useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
    refetchOnMount: false,
  });

  const backlog = tasks?.filter((t: Task) => t.status === StatusEnum.BACKLOG);
  const inProgress = tasks?.filter((t: Task) => t.status === StatusEnum.IN_PROGRESS);
  const done = tasks?.filter((t: Task) => t.status === StatusEnum.DONE);

  const handleCreateTask = () => {
    openModal(Modals.CREATE_TASK);
  };

  return (
    <div>
      <div className="flex justify-end items-center">
        <div
          onClick={handleCreateTask}
          className="rounded-full w-150 h-36 mb-20 bg-[#262626] flex justify-center items-center cursor-pointer text-[#FEFEFE]"
        >
          <span>Create Task</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-12">
        <StatusColumn title="Backlog" tasks={backlog}/>
        <StatusColumn title="In Progress" tasks={inProgress}/>
        <StatusColumn title="Done" tasks={done}/>
      </div>
    </div>
  );
};

export default TaskBoard;
