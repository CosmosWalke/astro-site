import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Astro Kit',
  description:
    "Astro Kit: a 2g dual tank live resin liquid diamonds vape, a .6g quad infused preroll and a limited edition collector's card. Five flavors. For adults 21+.",
  path: '/vape',
  image: 'vape.jpg',
})

export default function VapeLayout({ children }: { children: React.ReactNode }) {
  return children
}
