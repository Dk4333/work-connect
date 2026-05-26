import React from 'react';
import type { Metadata } from 'next';

// import { Analytics } from '@vercel/analytics/next'
import { AuthProvider } from '@/app/context/auth-context';
import { AppProvider } from '@/app/context/app-context';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tripfactory WorkConnect',
  description:
    'Reward employees with travel credits. Work from verified hotels with guaranteed connectivity.',
  generator: 'v0.app',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: '#000000',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          crossOrigin="anonymous"
          src="https://tweakcn.com/live-preview.min.js"
        />
      </head>
      <body className={`font-sans antialiased`}>
        <AuthProvider>
          <AppProvider>
            {children}
            <Toaster />
            {/* <Analytics /> */}
          </AppProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
