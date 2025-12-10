import { useState } from 'react';

import * as Dialog from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';

import { useModal } from '@/providers/ModalProvider';
import CustomMultipleSelect from '@/components/CustomMultipleSelect';

const AVAILABLE_LABELS = ['frontend', 'backend', 'bug', 'feature', 'urgent'];

export default function CreateTaskModal() {
  const { closeModal } = useModal();
  const [labels, setLabels] = useState<string[]>([]);

  return (
    <div className="min-h-400">
      <Dialog.Close
        className="absolute w-36 h-36 top-24 right-24 rounded-full bg-[#F6F6F6] flex justify-center items-center transition-opacity hover:opacity-100 cursor-pointer"
      >
        <XIcon className="w-12 h-12" fill="#262626" />
        <span className="sr-only">Close</span>
      </Dialog.Close>
      <Dialog.Title className="text-[18px] font-bold">Create Task</Dialog.Title>
      <div className="mt-32">
        <label htmlFor="name" className="block text-[12px] font-medium text-[#262626] mb-4">Task Name</label>
        <input name="name" className="w-full h-36 px-12 py-9 bg-[#FEFEFE] text=[12px] font-normal rounded-[8px] placeholder-[#707070] tracking-[-0.18px] border border-[#FEFEFE] mb-16 outline-none" placeholder="e.g. SEO meta tags" />
        <label htmlFor="key" className="block text-[12px] font-medium text-[#262626] mb-4">Task Key</label>
        <input name="key" className="w-full h-36 px-12 py-9 bg-[#FEFEFE] text=[12px] font-normal rounded-[8px] placeholder-[#707070] tracking-[-0.18px] border border-[#FEFEFE] mb-16 outline-none" placeholder="e.g. TASK-005" />
        <label htmlFor="description" className="block text-[12px] font-medium text-[#262626] mb-4">Description</label>
        <textarea name="description" className="w-full h-88 px-12 py-9 bg-[#FEFEFE] text=[12px] font-normal rounded-[8px] placeholder-[#707070] tracking-[-0.18px] border border-[#FEFEFE] mb-16 resize-none outline-none" placeholder="Task Description"  />
        <label htmlFor="labes" className="block text-[12px] font-medium text-[#262626] mb-4">Labels</label>
        <CustomMultipleSelect options={AVAILABLE_LABELS} items={labels} setItems={setLabels} />
      </div>

      <div className="w-full flex justify-end">
        <button
          className="h-36 w-150 mt-40 self-end bg-[#262626] text-[#FEFEFE] rounded-full cursor-pointer"
          onClick={closeModal}
        >
          Create
        </button>
      </div>
    </div>
  );
}
