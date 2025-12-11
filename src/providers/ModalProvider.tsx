"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

type ModalType = 'editTask' | 'deleteTask' | 'createTask' | null;

interface ModalContextValue {
  type: ModalType;
  data: any;
  openModal: (type: ModalType, data?: any) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [type, setType] = useState<ModalType>(null);
  const [data, setData] = useState<any>(null);

  const openModal = (type: ModalType, data: any = null) => {
    setType(type);
    setData(data);
  };

  const closeModal = () => {
    setType(null);
    setData(null);
  };

  return (
    <ModalContext.Provider value={{ type, data, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export default ModalProvider;

export const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used inside <ModalProvider />');
  return ctx;
}
