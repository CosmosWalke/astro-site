import type { Metadata } from 'next'

export const SITE_URL = 'https://www.astrouniverses.com'
export const SITE_NAME = 'ASTRO'
export const DEFAULT_DESCRIPTION =
  'ASTRO is a sci-fi universe: collectible trading cards, a comic saga and a war between five Houses. Step onto the Bridge and explore the Astroverse.'

interface PageMetaInput {
  title: string
  description: string
  path: string
  /** File name inside /public/og, 1200x630 */
  image?: string
  index?: boolean
}

// Заголовок, описание, canonical и превью для ссылок одной страницы
export function pageMeta({ title, description, path, image = 'default.jpg', index = true }: PageMetaInput): Metadata {
  const fullTitle = `${title} · ${SITE_NAME}`
  const ogImage = { url: `/og/${image}`, width: 1200, height: 630, alt: fullTitle }
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: false },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  }
}
