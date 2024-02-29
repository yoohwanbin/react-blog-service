import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Header from '@/components/Molecules/Header';
import { Toaster } from '@/components/Atoms/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'react-blog-service',
  description: 'react-blog-service',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Header />
          {children}
          <Toaster
            position="top-center"
            richColors
            toastOptions={{ duration: 1700 }}
          />
        </Providers>
      </body>
    </html>
  );
}
