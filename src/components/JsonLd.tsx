import { Locale } from '@/lib/i18n/config';

const BASE = 'https://www.tamires.dev';
const LAB_URL = `${BASE}/#lab`;
const SAME_AS = [
  'https://github.com/tamires-manhaes',
  'https://www.linkedin.com/in/tamires-manhaes/',
  'https://dev.to/tamires_dev',
  'https://www.tiktok.com/@tamires.dev',
];
const KNOWS_ABOUT = [
  'TypeScript',
  'React',
  'React 19',
  'Next.js',
  'Node.js',
  'Fastify',
  'PostgreSQL',
  'Design Systems',
  'Frontend Architecture',
  'SaaS MVP development',
  'Multi-tenant architecture',
  'RBAC / Role-based access control',
  'Applied AI',
  'LLM integration',
  'LLM streaming (SSE)',
  'Multi-agent orchestration',
  'MCP (Model Context Protocol)',
  'Tailwind CSS',
  'Radix UI',
  'Storybook',
  'Chromatic',
  'Turborepo',
  'Docker',
  'CI/CD',
  'Web Performance',
  'Web Accessibility',
];

type Service = {
  name: string;
  description: string;
  serviceType: string;
  deliveryLeadTime?: string;
};

function services(locale: Locale): Service[] {
  const pt = locale === 'pt';
  return [
    {
      name: pt
        ? 'Produto & SaaS MVP de ponta a ponta'
        : 'End-to-End Product & SaaS MVP',
      description: pt
        ? 'Arquitetura full stack, modelagem multi-tenant, auth & RBAC, API, UI responsiva, CI/CD e deploy em produção.'
        : 'Full-stack architecture, multi-tenant data modeling, auth & RBAC, API, responsive UI, CI/CD and production deploy.',
      serviceType: 'Full-stack product development',
      deliveryLeadTime: pt ? '3–6 semanas' : '3–6 weeks',
    },
    {
      name: pt ? 'IA aplicada & sistemas de LLM' : 'Applied AI & LLM Systems',
      description: pt
        ? 'Interfaces de LLM com streaming (SSE), fluxos multiagente, saídas estruturadas, integrações via ferramentas/MCP e controle de latência e custo.'
        : 'Streaming LLM interfaces (SSE), multi-agent workflows, structured outputs, tool calling / MCP integrations, latency and cost guardrails.',
      serviceType: 'Applied AI / LLM engineering',
      deliveryLeadTime: pt ? '2–5 semanas' : '2–5 weeks',
    },
    {
      name: pt
        ? 'Design Systems & arquitetura de frontend'
        : 'Design Systems & Frontend Architecture',
      description: pt
        ? 'Bibliotecas de componentes acessíveis, design tokens, documentação no Storybook, regressão visual, arquitetura de estado e auditoria de performance.'
        : 'Accessible component libraries, design tokens, Storybook documentation, visual regression setup, state management and performance audit.',
      serviceType: 'Design systems & frontend architecture',
      deliveryLeadTime: pt ? '2–4 semanas' : '2–4 weeks',
    },
    {
      name: pt
        ? 'Revisão de arquitetura & advisory técnico'
        : 'Architecture Review & Technical Advisory',
      description: pt
        ? 'Auditoria de arquitetura e codebase, revisão de RBAC/segurança, diagnóstico de gargalos, code review crítico e plano de ação técnico.'
        : 'Codebase & architecture audit, RBAC/security review, bottleneck diagnosis, PR reviews and an actionable technical roadmap.',
      serviceType: 'Technical advisory / consulting',
    },
  ];
}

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
        ? 'Engenheira de software full stack com foco em frontend, TypeScript, React, Node e AI. Consultoria e freelance sob demanda em tamires.dev.'
        : 'Software engineer taking on consulting and freelance work. Full stack, frontend-first. TypeScript, React, Node and AI. On-demand engineering and AI architecture at tamires.dev.',
      email: 'mailto:tamiresmanhaes4@gmail.com',
      knowsLanguage: ['pt-BR', 'en'],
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
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales / project inquiry',
        email: 'tamiresmanhaes4@gmail.com',
        availableLanguage: ['pt-BR', 'en'],
      },
      makesOffer: services(locale).map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          serviceType: s.serviceType,
          description: s.description,
          ...(s.deliveryLeadTime && {
            deliveryLeadTime: {
              '@type': 'QuantitativeValue',
              value: s.deliveryLeadTime,
              unitText: 'WEEK',
            },
          }),
          areaServed: 'Worldwide',
        },
        url: LAB_URL,
        offeredBy: {
          '@type': 'Person',
          name: 'Tamires Manhães',
          url: pt ? `${BASE}/pt` : `${BASE}/`,
        },
        availability: 'https://schema.org/InStock',
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
