import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard/', '/auth/', '/login', '/signup', '/private/'],
      },
    ],
    sitemap: 'https://brilliantcv.bitabyte.in/sitemap.xml',
  };
}
