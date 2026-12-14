import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'The War Map',
  description:
    'Five Houses fight for one world. Swear your cards to a House and watch the front move on the ASTRO War Map.',
  path: '/warmap',
  image: 'warmap.jpg',
  index: false,
})

export default function WarMapLayout({ children }: { children: React.ReactNode }) {
  return children
}
