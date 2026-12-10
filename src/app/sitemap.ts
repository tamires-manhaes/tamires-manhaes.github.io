import type { MetadataRoute } from 'next';

const BASE = 'https://www.tamires.dev';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/`,
      changeFrequency: 'monthly',
      priority: 1,
      lastModified,
      alternates: {
        languages: { en: `${BASE}/`, 'pt-BR': `${BASE}/pt` },
      },
    },
    {
      url: `${BASE}/pt`,
      changeFrequency: 'monthly',
      priority: 1,
      lastModified,
    },
    {
      url: `${BASE}/projects`,
      changeFrequency: 'monthly',
      priority: 0.7,
      lastModified,
    },
    {
      url: `${BASE}/blog`,
      changeFrequency: 'weekly',
      priority: 0.7,
      lastModified,
    },
    {
      url: `${BASE}/work/adopets`,
      changeFrequency: 'yearly',
      priority: 0.5,
      lastModified,
    },
  ];

  try {
    const { supabase } = await import('@/utils/supabase');
    const { data } = await supabase.from('projects').select('id');
    const projectRoutes: MetadataRoute.Sitemap = (data ?? []).map((p) => ({
      url: `${BASE}/project/${p.id}`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    }));
    return [...staticRoutes, ...projectRoutes];
  } catch {
    return staticRoutes;
  }
}
