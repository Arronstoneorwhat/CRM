import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { SupabaseProvider } from '../lib/supabase-provider';

export const metadata: Metadata = {
  title: 'Loan Aggregator CRM',
  description: 'Internal CRM for loan aggregators with secure lead management and analytics.',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SupabaseProvider>{children}</SupabaseProvider>
      </body>
    </html>
  );
}
