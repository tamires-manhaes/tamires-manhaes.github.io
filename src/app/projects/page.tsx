import type { Metadata } from 'next';
import ProjectsPage from './projects-page';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Web projects by Tamires Manhães: web applications, design systems and interactive experiences built with TypeScript, React and Node.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Tamires Manhães — Projects',
    description:
      'Web applications, design systems and interactive experiences built with TypeScript, React and Node.',
    url: 'https://www.tamires.dev/projects',
  },
};

export default function Projects() {
  return <ProjectsPage />;
}
