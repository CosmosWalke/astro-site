import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Community',
  description:
    'Follow ASTRO on Instagram and stay close to the Astroverse.',
  path: '/community',
  image: 'default.jpg',
})

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children
}
