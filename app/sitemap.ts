
import type { MetadataRoute } from 'next'
import { tools } from '@/lib/tools'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://quickkit-2zpj.netlify.app'

  const pages = [
    '',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    ...tools.map(tool => `/tools/${tool.slug}`)
  ]

  return pages.map(path => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/tools/') ? 0.8 : 0.5
  }))
}
