import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CryptoPulse - Live Dashboard & Watchlist',
  description: 'Live cryptocurrency prices and custom PostgreSQL watchlist powered by Next.js & Prisma',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-900 text-white min-h-screen flex flex-col`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}