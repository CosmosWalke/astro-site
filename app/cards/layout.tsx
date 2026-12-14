import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Trading Cards',
  description:
    '100 collectible ASTRO cards: astronauts, aliens, planets and ships across four rarities. Browse the full collection.',
  path: '/cards',
  image: 'cards.jpg',
})

export default function CardsLayout({ children }: { children: React.ReactNode }) {
  return children
}
