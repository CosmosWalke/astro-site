import Link from 'next/link'

export interface SectionTile {
  title: string
  line: string
  href: string
  image: string
  alt: string
}

export const CARDS_TILE: SectionTile = {
  title: 'The Cards',
  line: 'Heroes, ships and worlds. Edition I.',
  href: '/cards',
  image: '/image/cards-hero.webp',
  alt: 'ASTRO trading cards',
}

export const WAR_MAP_TILE: SectionTile = {
  title: 'The War Map',
  line: 'Five Houses, one planet. Swear a card to a House.',
  href: '/warmap',
  image: '/warmap/tile.webp',
  alt: 'The ASTRO War Map',
}

// Переходы между разделами: плитки в конце страницы, чтобы человек шёл дальше по сайту, а не в меню
export function SectionLinks({
  tiles,
  kicker = 'KEEP EXPLORING',
  children,
}: {
  tiles: SectionTile[]
  kicker?: string
  children?: React.ReactNode
}) {
  return (
    <section className="mx-auto max-w-7xl border-t border-white/5 px-4 py-12 md:px-8 md:py-16">
      <p className="mb-6 text-center font-mono text-[11px] tracking-[0.4em] text-[#00d4ff]">{kicker}</p>
      <div className={`grid gap-5 ${tiles.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {tiles.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="group relative block overflow-hidden rounded-3xl border border-white/10 transition-colors duration-300 hover:border-[#00d4ff]/60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tile.image}
              alt={tile.alt}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${tiles.length > 1 ? 'aspect-[16/10]' : 'aspect-[16/10] md:aspect-[16/6]'}`}
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6 md:p-7">
              <h3 className="text-3xl font-black tracking-tighter text-white md:text-4xl">{tile.title}</h3>
              <p className="mt-2 text-sm text-white/70">{tile.line}</p>
            </div>
          </Link>
        ))}
      </div>
      {children}
    </section>
  )
}
