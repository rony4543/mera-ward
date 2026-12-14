import type { Metadata } from 'next';
import './globals.css';
import { WardProvider } from '@/context/WardContext';
import { ModeSwitcher } from '@/components/ModeSwitcher';
import { NewActionModal } from '@/components/NewActionModal';
import { AdminAuthModal } from '@/components/admin/AdminAuthModal';

export const metadata: Metadata = {
  title: 'मेरा वार्ड — वार्ड 14, फलोदी (Civic Service Portal)',
  description:
    'मेरा वार्ड: नागरिक समस्या निवारण, विकास कार्य ट्रैकिंग, और स्थानीय सार्वजनिक सुविधा प्रणाली। प्रोटोटाइप आधारित डिज़ाइन।',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased min-h-screen">
        <WardProvider>
          <ModeSwitcher />
          <NewActionModal />
          <AdminAuthModal />
          {children}
        </WardProvider>
      </body>
    </html>
  );
}
