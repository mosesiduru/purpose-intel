"use client";

import type { ReactNode } from "react";
import { AudioProvider } from "@/components/audio/audio-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ToastProvider } from "@/components/providers/toast-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AudioProvider>{children}</AudioProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
