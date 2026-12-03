'use client';

import type { ReactNode } from 'react';

import { useSessionExpired } from '@/hooks/use-session-expired';
import { ToastProvider } from '@/components/toast/ToastProvider';
import { ThemeProvider } from '@/module/ThemeProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  useSessionExpired();

  return (
    <ThemeProvider>
      {children}
      <ToastProvider />
    </ThemeProvider>
  );
}
