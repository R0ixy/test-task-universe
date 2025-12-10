import React from 'react';
import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';

import QueryProvider from '@/providers/QueryProvider';
import ToastProvider from '@/providers/ToastProvider';
import ModalProvider from '@/providers/ModalProvider';
import ModalRoot from '@/components/ModalRoot';

import './globals.css';

const DMSans = DM_Sans({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Tasks Board',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${DMSans.className} antialiased`}>
        <QueryProvider>
          <ModalProvider>
            {children}
            <ToastProvider/>
            <ModalRoot />
          </ModalProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
