import "./globals.css";
import { Cairo, Inter } from 'next/font/google';
import ClientProviders from "@/components/ClientProviders";
import type { Metadata } from "next";

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-cairo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'قشه - Qasha Coffee',
  description: 'مقهى تقليدي يقدم أفضل حبوب القهوة ومعدات التحضير | Traditional café offering premium coffee beans and brewing equipment',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} ${inter.variable}`} suppressHydrationWarning>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}

