'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import AntdConfigProvider from './AntdConfigProvider';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AntdConfigProvider>
        {children}
      </AntdConfigProvider>
    </ThemeProvider>
  );
}
