import type { Metadata } from 'next';
import AdopetsCasePage from './adopets-case';

export const metadata: Metadata = {
  title: 'AdoPets — Monorepo Case · Full Stack',
  description:
    'Case study: AdoPets adoption platform. Full stack monorepo with design system, Node backend and frontend-first architecture.',
  alternates: { canonical: '/work/adopets' },
  openGraph: {
    title: 'Tamires Manhães — AdoPets Monorepo Case',
    description:
      'Case study: AdoPets adoption platform. Full stack monorepo with design system, Node backend and frontend-first architecture.',
    url: 'https://www.tamires.dev/work/adopets',
    type: 'article',
  },
};

export default function AdopetsPage() {
  return <AdopetsCasePage />;
}
