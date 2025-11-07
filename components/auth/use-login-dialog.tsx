"use client";

import { createContext, useContext, useState } from "react";

type LoginDialogContextType = {
  isOpen: boolean;
  openDialog: () => void;
  closeDialog: () => void;
};

const LoginDialogContext = createContext<LoginDialogContextType | undefined>(
  undefined
);

export function LoginDialogProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openDialog = () => setIsOpen(true);
  const closeDialog = () => setIsOpen(false);

  return (
    <LoginDialogContext.Provider value={{ isOpen, openDialog, closeDialog }}>
      {children}
    </LoginDialogContext.Provider>
  );
}

export function UseLoginDialog() {
  const context = useContext(LoginDialogContext);
  if (!context) {
    throw new Error("useLoginDialog must be used inside LoginDialogProvider");
  }
  return context;
}
