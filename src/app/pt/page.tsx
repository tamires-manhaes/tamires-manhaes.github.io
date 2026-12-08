import type { Metadata } from 'next';
import Layout from '@/components/Layout';
import { PersonJsonLd } from '@/components/JsonLd';
import Hero from '@/components/Sections/Hero';
import Work from '@/components/Sections/Work';
import Stack from '@/components/Sections/Stack';
import Thread from '@/components/Sections/Thread';
import Experience from '@/components/Sections/Experience';
import About from '@/components/Sections/About';
import Contact from '@/components/Sections/Contact';

export const metadata: Metadata = {
  title: {
    absolute:
      'Tamires Manhães — Engenheira de Software · Consultoria & Freelance',
  },
  description:
    'Engenheira de software aceitando trabalhos de consultoria e freelance. Full stack, foco em frontend. TypeScript, React, Node e AI.',
  alternates: {
    canonical: '/pt',
    languages: {
      en: 'https://www.tamires.dev/',
      'pt-BR': 'https://www.tamires.dev/pt',
    },
  },
  openGraph: {
    title: 'Tamires Manhães — Engenheira de Software · Consultoria & Freelance',
    description:
      'Engenheira de software full stack, foco em frontend. TypeScript, React, Node e AI. Consultoria e freelance.',
    url: 'https://www.tamires.dev/pt',
    locale: 'pt_BR',
  },
  twitter: {
    title: 'Tamires Manhães — Engenheira de Software',
    description:
      'Engenheira de software full stack, foco em frontend. TypeScript, React, Node e AI.',
  },
};

export default function HomePt() {
  return (
    <>
      <PersonJsonLd locale="pt" />
      <Layout locale="pt">
        <Hero />
        <Work />
        <Stack />
        <Thread />
        <Experience />
        <About />
        <Contact />
      </Layout>
    </>
  );
}
