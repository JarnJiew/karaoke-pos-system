import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Karaoke POS & Ordering',
  description: 'Staff POS dashboard and customer karaoke room ordering app.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
