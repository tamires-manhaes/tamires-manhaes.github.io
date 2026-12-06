import type { Metadata, Viewport } from 'next';
import { fraunces, inter, jetbrainsMono } from '@/lib/fonts';
import './globals.css';
import { Providers } from '@/components/providers';

export const viewport: Viewport = {
  themeColor: '#211b16',
};

export const metadata: Metadata = {
  title: 'Tamires Manhães — Software Engineer · Consulting & Freelance',
  description:
    'Software engineer taking on consulting and freelance work. Full stack, frontend-first. TypeScript, React, Node and AI.',
  openGraph: {
    title: 'Tamires Manhães — Software Engineer · Consulting & Freelance',
    description:
      'Full stack, frontend-first software engineer. Consulting and freelance work.',
    type: 'website',
    url: 'https://tamires.dev',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {/* Widget do assistente (repo externo: portfolio-ai-assistant) — spec §4 */}
        <script
          defer
          data-assistant-url={process.env.NEXT_PUBLIC_ASSISTANT_URL}
          src={`${process.env.NEXT_PUBLIC_ASSISTANT_URL}/widget.js`}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
