"use client";

import * as Dialog from '@radix-ui/react-dialog';

import { useModal } from '@/providers/ModalProvider';
import { Modals } from '@/lib/types';

import EditTaskModal from './modals/EditTaskModal';
import DeleteTaskModal from './modals/DeleteTaskModal';
import CreateTaskModal from './modals/CreateTaskModal';

const GlobalModal = () => {
  const { type, data, closeModal } = useModal();

  return (
    <Dialog.Root open={!!type} onOpenChange={(o) => !o && closeModal()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80" />

        <Dialog.Content
          className="
            fixed left-1/2 top-1/2
            -translate-x-1/2 -translate-y-1/2
            rounded-3xl bg-[#EFEFF2] shadow-xl p-24
          "
          aria-describedby={undefined}
        >
          {type === Modals.EDIT_TASK && <EditTaskModal task={data} />}
          {type === Modals.DELETE_TASK && <DeleteTaskModal task={data} />}
          {type === Modals.CREATE_TASK && <CreateTaskModal />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default GlobalModal;
