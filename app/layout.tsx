import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { StoreProvider } from '@/components/providers/store-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LoanPro - Professional Loan Services',
  description: 'Connect with trusted loan agents and find the perfect loan solution for your needs. Personal, business, mortgage, and auto loans available.',
  keywords: 'loans, personal loans, business loans, mortgage, auto loans, loan broker',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
    >
      <html lang="en">
        <body className={inter.className}>
          <StoreProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </StoreProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
