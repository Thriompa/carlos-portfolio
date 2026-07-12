import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: 'https://carlosmansour.com/sitemap.xml',
    host: 'https://carlosmansour.com',
  }
}
