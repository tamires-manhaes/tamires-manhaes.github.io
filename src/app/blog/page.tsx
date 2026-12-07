import type { Metadata } from 'next';
import BlogPage from './blog-page';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Articles by Tamires Manhães about frontend development, UI/UX design and the latest web technologies.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Tamires Manhães — Blog',
    description:
      'Articles about frontend development, UI/UX design and the latest web technologies.',
    url: 'https://www.tamires.dev/blog',
  },
};

export default function Blog() {
  return <BlogPage />;
}
