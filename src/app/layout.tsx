import type {Metadata} from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { MusicPlayerProvider } from '@/context/MusicPlayerContext';
import { ChatWidget } from '@/components/chat/chat-widget';
import { StaffNotificationListener } from '@/components/admin/staff-notification-listener';

export const metadata: Metadata = {
  title: 'Outland WL',
  description: 'Site de candidature à la liste blanche pour le serveur RP Outland GTA.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <FirebaseClientProvider>
          <MusicPlayerProvider>
            <Header />
            <main className="flex-1 flex flex-col">{children}</main>
            <Toaster />
            <ChatWidget />
            <StaffNotificationListener />
          </MusicPlayerProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
