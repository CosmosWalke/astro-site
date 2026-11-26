import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Cargo Bay',
  description:
    'The ASTRO lineup: Astro Kit vapes, Astro Fuel flower and quad infused prerolls. For adults 21+.',
  path: '/cargobay',
  image: 'products.jpg',
})

export default function CargobayLayout({ children }: { children: React.ReactNode }) {
  return children
}
