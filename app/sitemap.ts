import type { MetadataRoute } from 'next'
import { SITE_METADATA } from '@/lib/site-metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_METADATA.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
