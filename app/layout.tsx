'use client';
import NavBar from './components/NavBar';
// layout.tsx or layout.jsx
import './globals.css'


import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}

