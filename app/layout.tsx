import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Test Simple - Hello World Mini App',
  description: 'A production-ready Next.js Base Mini App built with modern technologies',
  keywords: ['Next.js', 'Base', 'Mini App', 'Hello World', 'React', 'TypeScript'],
  authors: [{ name: 'Zara' }],
  creator: 'Zara',
  publisher: 'Zara',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://test-simple.vercel.app'),
  openGraph: {
    title: 'Test Simple - Hello World Mini App',
    description: 'A production-ready Next.js Base Mini App built with modern technologies',
    url: 'https://test-simple.vercel.app',
    siteName: 'Test Simple',
    images: [
      {
        url: 'https://dummyimage.com/1200x628/0a0b0d/ffffff.png&text=Test+Simple',
        width: 1200,
        height: 628,
        alt: 'Test Simple - Hello World Mini App',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Test Simple - Hello World Mini App',
    description: 'A production-ready Next.js Base Mini App built with modern technologies',
    images: ['https://dummyimage.com/1200x628/0a0b0d/ffffff.png&text=Test+Simple'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
