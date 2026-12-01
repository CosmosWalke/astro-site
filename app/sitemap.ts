import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

const ROUTES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/cards', priority: 0.8 },
  { path: '/houses', priority: 0.7 },
  { path: '/comic', priority: 0.7 },
  { path: '/about', priority: 0.7 },
  { path: '/lore', priority: 0.6 },
  { path: '/community', priority: 0.5 },
  { path: '/support', priority: 0.3 },
  { path: '/terms', priority: 0.2 },
  { path: '/privacy', priority: 0.2 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    changeFrequency: 'weekly',
    priority,
  }))
}
