"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type AuthMode = "login" | "register";

type OpenAuthOptions = {
  email?: string;
};

type AuthSidebarContextValue = {
  isOpen: boolean;
  mode: AuthMode | null;
  initialEmail: string;
  openAuth: (mode: AuthMode, options?: OpenAuthOptions) => void;
  closeAuth: () => void;
  setMode: (mode: AuthMode) => void;
};

const AuthSidebarContext = createContext<AuthSidebarContextValue | null>(null);

export function AuthSidebarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setModeState] = useState<AuthMode | null>(null);
  const [initialEmail, setInitialEmail] = useState("");

  const openAuth = useCallback((m: AuthMode, options?: OpenAuthOptions) => {
    setModeState(m);
    setInitialEmail(options?.email?.trim() || "");
    setIsOpen(true);
  }, []);

  const closeAuth = useCallback(() => {
    setIsOpen(false);
    setModeState(null);
    setInitialEmail("");
  }, []);

  const setMode = useCallback((m: AuthMode) => {
    setModeState(m);
  }, []);

  return (
    <AuthSidebarContext.Provider
      value={{ isOpen, mode, initialEmail, openAuth, closeAuth, setMode }}
    >
      {children}
    </AuthSidebarContext.Provider>
  );
}

export function useAuthSidebar() {
  const ctx = useContext(AuthSidebarContext);
  if (!ctx) {
    throw new Error("useAuthSidebar must be used within AuthSidebarProvider");
  }
  return ctx;
}
