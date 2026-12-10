import type { Metadata, Viewport } from 'next';
import { fraunces, inter, jetbrainsMono } from '@/lib/fonts';
import './globals.css';
import { Providers } from '@/components/providers';

export const viewport: Viewport = {
  themeColor: '#211b16',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tamires.dev'),
  title: {
    default: 'Tamires Manhães — Software Engineer · Consulting & Freelance',
    template: '%s — Tamires Manhães',
  },
  description:
    'Software engineer taking on consulting and freelance work. Full stack, frontend-first. TypeScript, React, Node and AI. On-demand engineering and AI architecture.',
  keywords: [
    'Tamires Manhães',
    'software engineer consultant',
    'frontend architecture consulting',
    'design systems consultant',
    'SaaS MVP development',
    'multi-tenant SaaS',
    'RBAC implementation',
    'LLM integration developer',
    'AI feature development',
    'Next.js consultant',
    'React TypeScript freelance',
    'engenheira de software freelance',
    'consultoria de software',
    'arquitetura de IA',
    'design system freelancer',
    'Salvador BR remote',
  ],
  alternates: {
    canonical: '/',
    languages: {
      en: 'https://www.tamires.dev/',
      'pt-BR': 'https://www.tamires.dev/pt',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Tamires Manhães — Software Engineer · Consulting & Freelance',
    description:
      'Full stack, frontend-first software engineer. TypeScript, React, Node and AI. Consulting and freelance work.',
    type: 'profile',
    url: 'https://www.tamires.dev/',
    siteName: 'Tamires Manhães',
    locale: 'en_US',
    alternateLocale: ['pt_BR'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tamires Manhães — Software Engineer',
    description:
      'Full stack, frontend-first software engineer. TypeScript, React, Node and AI.',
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
