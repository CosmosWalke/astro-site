import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'The Void, Issue One',
  description:
    'Read the ASTRO comic right here. The Void, Issue One: From the Darkness. All 33 pages, free.',
  path: '/comic',
  image: 'comic.jpg',
})

export default function ComicLayout({ children }: { children: React.ReactNode }) {
  return children
}
