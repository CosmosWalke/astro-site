import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

// Прототип новой главной: в поиск не пускаем
export const metadata: Metadata = pageMeta({
  title: 'Enter the Astroverse',
  description: 'ASTRO: collectible cards, a comic saga and the Astro Kit lineup.',
  path: '/next',
  image: 'default.jpg',
  index: false,
})

export default function NextHomeLayout({ children }: { children: React.ReactNode }) {
  return children
}
