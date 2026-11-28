import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'The Five Houses',
  description:
    'Federation, Vorkhan, Mercanti, Vergent, Ophus. Five Houses fight over Astro. Read who they are and pick your side.',
  path: '/houses',
  image: 'default.jpg',
})

export default function HousesLayout({ children }: { children: React.ReactNode }) {
  return children
}
