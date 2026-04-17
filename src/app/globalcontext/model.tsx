"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

type ModalContextValue = {
  show: boolean;
  openModal: () => void;
  closeModal: () => void;
  // useModal: () => ModalContextValue;
};

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

type ModalProviderProps = {
  children: ReactNode;
};

export function ModalProvider({ children }: ModalProviderProps) {
  const [show, setShow] = useState(false);

  const openModal = () => setShow(true);
  const closeModal = () => setShow(false);

  return (
    <ModalContext.Provider value={{ show, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}