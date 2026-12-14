import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'The Astroverse',
  description:
    'The legend of Astro: a galaxy on the edge of revelation, the Void that threatens it and the champions who rise. Lore, galaxy map, cards and comic in one place.',
  path: '/about',
  image: 'about.jpg',
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
