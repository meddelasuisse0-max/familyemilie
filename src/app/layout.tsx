import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/shared/app-shell';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'EMILIE FAMILY',
  description: 'L\'application de communication pour la famille EMILIE.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <h1 className="text-xl font-headline font-bold">EMILIE FAMILY</h1>
        <AppShell>{children}</AppShell>
        <Toaster />
      </body>
    </html>
  );
}
