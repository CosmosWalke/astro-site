import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Lore',
  description:
    'The lore of the Astroverse: the Great Echo, the Stellar Federation, the Void Entities and the Keepers.',
  path: '/lore',
  image: 'about.jpg',
})

export default function LoreLayout({ children }: { children: React.ReactNode }) {
  return children
}
