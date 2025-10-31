import type { ReactNode } from 'react';
import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Next Navbar Tree',
  description: 'Black navbar with collapsible tree structure'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="content">
          {children}
        </main>
      </body>
    </html>
  );
}


