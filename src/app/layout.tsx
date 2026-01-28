import "./globals.css";
import { Cairo, Playfair_Display } from 'next/font/google';
import ClientProviders from "@/components/ClientProviders";
import type { Metadata } from "next";

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-cairo',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-playfair',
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
      <body className={`${cairo.variable} ${playfair.variable}`} suppressHydrationWarning>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}

