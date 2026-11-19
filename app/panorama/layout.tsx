import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Bridge',
  description:
    'The Bridge of the ASTRO ship.',
  path: '/panorama',
  image: 'default.jpg',
  index: false,
})

export default function PanoramaLayout({ children }: { children: React.ReactNode }) {
  return children
}
