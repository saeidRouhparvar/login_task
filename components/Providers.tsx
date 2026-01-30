'use client';

import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import { ThemeProvider } from '@/context/theme-context';
import { ReactNode } from 'react';
import { DirHandler } from './DirHandler';

export default function Providers({ children }: { children: ReactNode }) {

  return (
    <ThemeProvider>
      <I18nextProvider i18n={i18n}>
        <DirHandler/>
        {children}
      </I18nextProvider>
    </ThemeProvider>
  );
}