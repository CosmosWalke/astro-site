import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Prerolls',
  description:
    'ASTRO Quad Infused Dark Matter prerolls. For adults 21+.',
  path: '/prerolls',
  image: 'prerolls.jpg',
})

export default function PrerollsLayout({ children }: { children: React.ReactNode }) {
  return children
}
