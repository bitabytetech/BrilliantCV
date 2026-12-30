import type { MetadataRoute } from 'next';

const BASE_URL = 'https://brilliantcv.bitabyte.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-30T00:00:00.000Z');

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/builder`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];
}
