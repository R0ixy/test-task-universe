"use client";

import React from 'react';

import { Modals, Task } from '@/lib/types';
import * as Dialog from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useModal } from '@/providers/ModalProvider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/typedFetch';
import { toast } from 'sonner';

interface IProps {
  task: Task;
}

const DeleteTaskModal: React.FC<IProps> = ({ task }) => {
  const { closeModal, openModal } = useModal();
  const queryClient = useQueryClient();
  const { handleSubmit } = useForm();

  const mutation = useMutation<Task, Error>({
    mutationFn: (values) =>
      apiFetch<Task>(`${process.env.NEXT_PUBLIC_BASE_URL}/api/tasks/${task.id}`, {
        method: 'DELETE',
        body: JSON.stringify(values),
      }),
  });

  const onSubmit = () => {
    mutation.mutate(undefined,
    {
      onSuccess: (deleted) => {
        queryClient.setQueryData<Task[]>(['tasks'], (old) =>
          old?.filter((t) => t.id !== deleted.id) ?? [],
        );
        toast.success('Successfully deleted');
        closeModal();
      },
        onError: (error) => {
        toast.error(error.message);
    }
    });
  };

  const handleCancel = () => {
    openModal(Modals.EDIT_TASK, task);
  };

  return (
    <div className="min-h-180 w-[432px]">
      <Dialog.Close
        className="absolute w-36 h-36 top-24 right-24 rounded-full bg-[#F6F6F6] flex justify-center items-center transition-opacity hover:opacity-100 cursor-pointer"
      >
        <XIcon className="w-12 h-12" fill="#262626" />
        <span className="sr-only">Close</span>
      </Dialog.Close>
      <Dialog.Title className="text-[18px] font-bold">Delete task &ldquo;{task.name}&rdquo;?</Dialog.Title>
      <div className="mt-32 text-[#262626] text-[12px] font-normal">
        This action is irreversible. After deleting, you will lose access to all settings, groups, modification history, and results of this task. The task cannot be restored. Are you sure you want to delete this task?
      </div>
      <div className="w-full flex justify-end items-center mt-40 gap-16">
        <button onClick={handleCancel} className="text-[#262626] text-[12px] font-medium cursor-pointer p-8">Cancel</button>
        <button
          className="h-36 w-150 self-end bg-[#262626] text-[#FEFEFE] rounded-full cursor-pointer"
          onClick={handleSubmit(onSubmit)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteTaskModal;
