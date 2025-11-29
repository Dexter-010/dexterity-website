import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dexterity - Premium IT Solutions & Training',
  description:
    'Expert IT consulting, cloud architecture, AI integration, and professional training courses',
  keywords: [
    'IT consulting',
    'cloud architecture',
    'AI integration',
    'DevOps',
    'training courses',
  ],
  authors: [{ name: 'Dexterity' }],
  openGraph: {
    title: 'Dexterity - Premium IT Solutions & Training',
    description: 'Expert IT consulting and professional training',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
