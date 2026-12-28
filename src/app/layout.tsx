import type { Metadata } from 'next';
import './globals.css';
import DefaultLayout from '@/components/layout/DefaultLayout';

export const metadata: Metadata = {
  title: 'Rhesa Davinanto — Full-stack Software Engineer',
  description: 'Portfolio of Rhesa Davinanto, a full-stack software engineer building useful web products.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-general-variable antialiased">
        <DefaultLayout>
            {children}
        </DefaultLayout>
      </body>
    </html>
  );
}
