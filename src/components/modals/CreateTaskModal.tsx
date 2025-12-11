"use client"

import * as Dialog from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from 'sonner';
import clsx from 'clsx';

import { useModal } from '@/providers/ModalProvider';
import CustomMultipleSelect from '@/components/CustomMultipleSelect';
import { StatusEnum, Task } from '@/lib/types';
import { apiFetch } from '@/lib/typedFetch';
import { TASK_LABELS } from '@/lib/constants';

interface IFormData {
  name: string;
  key: string;
  description: string;
  status: string;
  labels: string[];
}

const CreateTaskModal = ()=> {
  const { closeModal } = useModal();
  const queryClient = useQueryClient();

  const mutation = useMutation<Task, Error, IFormData>({
    mutationFn: (values) =>
      apiFetch<Task>(`${process.env.NEXT_PUBLIC_BASE_URL}/api/tasks/`, {
        method: 'POST',
        body: JSON.stringify(values),
      }),
  });

  const { register, setValue, watch, handleSubmit, formState: { errors, isDirty } } = useForm<IFormData>({
    defaultValues: {
      name: '',
      key: '',
      description: '',
      status: StatusEnum.BACKLOG,
      labels: [],
    }
  });

  const setLabels = (label: string[]) => {
    setValue('labels', label);
  }

  const labels = watch('labels');

  const onSubmit = (data: IFormData) => {
    mutation.mutate(data,
      {
        onSuccess: (created) => {
          queryClient.setQueryData<Task[]>(['tasks'], (old) =>
            old ? [...old, created] : [created],
          );
          toast.success('Successfully created');
          closeModal();
        },
        onError: (error) => {
          toast.error(error.message);
        }
      });
  };

  return (
    <div className="min-h-400 w-[520px]">
      <Dialog.Close
        className="absolute w-36 h-36 top-24 right-24 rounded-full bg-[#F6F6F6] flex justify-center items-center transition-opacity hover:opacity-100 cursor-pointer"
      >
        <XIcon className="w-12 h-12" fill="#262626" />
        <span className="sr-only">Close</span>
      </Dialog.Close>
      <Dialog.Title className="text-[18px] font-bold">Create Task</Dialog.Title>
      <div className="mt-32">
        <label htmlFor="name" className="block text-[12px] font-medium text-[#262626] mb-4">Task Name</label>
        <input
          className="w-full h-36 px-12 py-9 bg-[#FEFEFE] text=[12px] font-normal rounded-[8px] placeholder-[#707070] text-[12px] tracking-[-0.18px] border border-[#FEFEFE] outline-none"
          placeholder="e.g. SEO meta tags"
          {...register("name", { required: true })}
        />
        {errors.name && <span className="text-red-800 text-[10px]">Name is required!</span>}
        <label htmlFor="key" className="block text-[12px] font-medium text-[#262626] mb-4 mt-16">Task Key</label>
        <input
          className="w-full h-36 px-12 py-9 bg-[#FEFEFE] text=[12px] font-normal rounded-[8px] placeholder-[#707070] text-[12px] tracking-[-0.18px] border border-[#FEFEFE] outline-none"
          placeholder="e.g. TASK-005"
          {...register("key", { required: true })}
        />
        {errors.key && <span className="text-red-800 text-[10px]">Key is required!</span>}
        <label htmlFor="description" className="block text-[12px] font-medium text-[#262626] mb-4 mt-16">Description</label>
        <textarea
          className="w-full h-88 px-12 py-9 bg-[#FEFEFE] text=[12px] font-normal rounded-[8px] placeholder-[#707070] text-[12px] tracking-[-0.18px] border border-[#FEFEFE] resize-none outline-none"
          placeholder="Task Description"
          {...register("description", { required: false })}
        />
        <label htmlFor="labes" className="block text-[12px] font-medium text-[#262626] mb-4 mt-16">Labels</label>
        <CustomMultipleSelect options={TASK_LABELS} value={labels} onChange={setLabels} placeholder="Choose Label" />
      </div>

      <div className="w-full flex justify-end">
        <button
          disabled={mutation.isPending || !!errors?.name || !!errors?.key || !isDirty}
          className={clsx("h-36 w-150 mt-40 self-end bg-[#262626] text-[#FEFEFE] rounded-full cursor-pointer", {
              'bg-[#A8A8A8]': mutation.isPending || errors?.name || errors?.key || !isDirty,
            }
          )}
          onClick={handleSubmit(onSubmit)}
        >
          {mutation.isPending ? 'Loading' : 'Create'}
        </button>
      </div>
    </div>
  );
}

export default CreateTaskModal;
