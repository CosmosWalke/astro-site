import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Galaxy Map',
  description:
    'An interactive map of the Astroverse.',
  path: '/galaxy-map-demo',
  image: 'default.jpg',
  index: false,
})

export default function GalaxyMapDemoLayout({ children }: { children: React.ReactNode }) {
  return children
}
