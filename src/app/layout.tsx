import type { Metadata } from 'next';
import { QueryProvider } from '@/providers/query-provider';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: `Naorijo — Know what’s real`,
    template: `%s | Naorijo — Know what’s real`,
  },
  description:
    'Product verification and traceability for brands and the people who trust them.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' data-scroll-behavior='smooth'>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
