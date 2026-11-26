import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Astro Fuel',
  description:
    'Astro Fuel flower kits in eight strains, each packed with a quad infused preroll. For adults 21+.',
  path: '/flowers',
  image: 'flowers.jpg',
})

export default function FlowersLayout({ children }: { children: React.ReactNode }) {
  return children
}
