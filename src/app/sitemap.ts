import type { MetadataRoute } from 'next';

const BASE = 'https://www.tamires.dev';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/pt`, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/projects`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/work/adopets`, changeFrequency: 'yearly', priority: 0.5 },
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
