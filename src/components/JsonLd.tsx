import { Locale } from '@/lib/i18n/config';

const BASE = 'https://www.tamires.dev';
const SAME_AS = [
  'https://github.com/tamires-manhaes',
  'https://www.linkedin.com/in/tamires-manhaes/',
  'https://dev.to/tamires_dev',
  'https://www.tiktok.com/@tamires.dev',
];
const KNOWS_ABOUT = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Fastify',
  'PostgreSQL',
  'Design Systems',
  'Frontend Architecture',
  'LLM integration',
  'Web Accessibility',
];

export function PersonJsonLd({ locale }: { locale: Locale }) {
  const pt = locale === 'pt';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: 'Tamires Manhães',
      givenName: 'Tamires',
      familyName: 'Manhães',
      url: pt ? `${BASE}/pt` : `${BASE}/`,
      jobTitle: 'Software Engineer',
      description: pt
        ? 'Engenheira de software full stack com foco em frontend, TypeScript, React, Node e AI. Consultoria e freelance.'
        : 'Software engineer taking on consulting and freelance work. Full stack, frontend-first. TypeScript, React, Node and AI.',
      email: 'mailto:tamiresmanhaes4@gmail.com',
      knowsAbout: KNOWS_ABOUT,
      sameAs: SAME_AS,
      workLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Salvador',
          addressRegion: 'BA',
          addressCountry: 'BR',
        },
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
