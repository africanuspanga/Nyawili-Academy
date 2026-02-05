import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/learn', '/teach', '/admin'],
    },
    sitemap: 'https://nyawilitips.com/sitemap.xml',
  }
}
