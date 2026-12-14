import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

// Прототип новой главной: в поиск не пускаем
export const metadata: Metadata = pageMeta({
  title: 'Enter the Astroverse',
  description: 'ASTRO: collectible cards, a comic saga and a war between five Houses.',
  path: '/next',
  image: 'default.jpg',
  index: false,
})

export default function NextHomeLayout({ children }: { children: React.ReactNode }) {
  return children
}
