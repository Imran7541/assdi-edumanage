import './globals.css';
import type { Metadata } from 'next';
import { PWARegister } from '../components/pwa-register';
import { PWAInstallBanner } from '../components/pwa-install-banner';
import { AuthGuard } from '../components/auth-guard';

export const metadata: Metadata = {
  title: 'ASSDI Learning Management System',
  description: 'As-Sunnah Skill Development Institute Student Learning Progress & Feedback Platform',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon-192.png',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ASSDI LMS',
  },
};

export const viewport = {
  themeColor: '#13884D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <head>
        {/* Preload official As-Sunnah Foundation typography assets */}
        <link rel="preload" href="/fonts/Bornomala-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Bornomala-Bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/UbuntuSans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..900;1,9..144,400..900&family=Noto+Sans+Bengali:wght@300;400;500;600;700;800&family=Tiro+Bangla:ital@0;1&family=Inter:wght@300;400;500;600;700;800;900&family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen bg-[#F3F7F5] text-slate-800 flex flex-col antialiased">
        <PWARegister />
        <AuthGuard>{children}</AuthGuard>
        <PWAInstallBanner />
      </body>
    </html>
  );
}
