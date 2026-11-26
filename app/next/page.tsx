'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MobileMenu } from '@/components/ui/mobile-menu'
import { ScrollFilm, type FilmPhase } from '@/components/home-film/scroll-film'
import { LEGAL_LINKS } from '@/lib/site-info'

// Пять Домов: герб и имя
const HOUSES = [
  { id: 'federation', name: 'Federation', color: '#f4c56a' },
  { id: 'vorkhan', name: 'Vorkhan', color: '#ff6a4d' },
  { id: 'mercanti', name: 'Mercanti', color: '#e7b0ff' },
  { id: 'vergent', name: 'Vergent', color: '#7be38b' },
  { id: 'ophus', name: 'Ophus', color: '#7fd4ff' },
]

export default function NextHome() {
  const [phase, setPhase] = useState<FilmPhase>('dark')

  return (
    <main className="relative bg-[#050508] text-white">
      <style>{`
        @font-face { font-family: 'CCUltimatum'; src: url('/fonts/CCUltimatum-Heavy.ttf') format('truetype'); font-weight: 900; font-display: swap; }
        .film-display { font-family: 'CCUltimatum', 'Space Grotesk', sans-serif; font-weight: 900; text-transform: uppercase; }
        .film-beat { will-change: opacity, transform; }
      `}</style>

      <header
        className={`fixed inset-x-0 top-0 z-40 flex items-center gap-6 px-5 py-5 transition-colors duration-500 md:px-10 text-white ${phase === 'after' ? 'bg-[#050508]/85 backdrop-blur-md' : ''}`}
      >
        <Link href="/next" aria-label="ASTRO home" className="block shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/astro-wordmark-white.png" alt="ASTRO" className="h-4 w-auto md:h-5" />
        </Link>
        <a
          href="#explore"
          className="rounded-full border border-current/40 px-4 py-2 font-mono text-[11px] tracking-[0.2em] transition-colors hover:bg-white hover:text-black"
        >
          <span className="md:hidden">SKIP</span>
          <span className="hidden md:inline">SKIP INTRO</span>
        </a>
      </header>
      {/* вкладки появляются после фильма, чтобы не лежать поверх него */}
      <MobileMenu tabs={phase === 'after'} tabsClassName="!top-[17px]" />

      <ScrollFilm onPhaseChange={setPhase} />

      <section id="explore" className="relative z-10 scroll-mt-24 bg-[#050508] px-5 pb-24 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-mono text-[11px] tracking-[0.4em] text-[#f4c56a]">THE FIVE HOUSES</p>
          <h2 className="film-display max-w-[16ch] text-4xl leading-[0.95] md:text-6xl">Five Houses. One war.</h2>
          <p className="mt-5 max-w-md text-base text-white/70">Pick a House and swear your cards to it on the War Map.</p>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
            {HOUSES.map((h) => (
              <div
                key={h.id}
                className="rounded-3xl border border-white/10 bg-black p-5 text-center last:col-span-2 md:last:col-span-1"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/houses/${h.id}.webp`} alt={`House ${h.name} emblem`} loading="lazy" className="mx-auto aspect-square w-full max-w-[220px] object-contain" />
                <h3 className="film-display mt-3 text-xl" style={{ color: h.color }}>
                  {h.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          <Link href="/cards" className="group relative block overflow-hidden rounded-3xl border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/image/cards-hero.webp" alt="ASTRO trading cards" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-7">
              <h3 className="film-display text-3xl md:text-4xl">The Cards</h3>
              <p className="mt-2 text-sm text-white/70">Heroes, ships and worlds. Edition I.</p>
            </div>
          </Link>
          <Link href="/warmap" className="group relative block overflow-hidden rounded-3xl border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/warmap/tile.webp" alt="The ASTRO War Map" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-7">
              <h3 className="film-display text-3xl md:text-4xl">The War Map</h3>
              <p className="mt-2 text-sm text-white/70">Five Houses, one planet.</p>
            </div>
          </Link>
          <a
            href="https://heyzine.com/flip-book/d2e1bcc5d9.html#page/1"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-3xl border border-white/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/image/comicsback.webp" alt="ASTRO comic, Issue One" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-7">
              <h3 className="film-display text-3xl md:text-4xl">The Comic</h3>
              <p className="mt-2 text-sm text-white/70">Read Issue One.</p>
            </div>
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 text-sm text-white/55 md:flex-row md:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/astro-logo-white.png" alt="ASTRO" loading="lazy" className="h-14 w-auto" />
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="https://www.instagram.com/enter.astroverse" target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/community" className="hover:text-white">Community</Link>
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>
            ))}
          </nav>
        </div>
      </footer>
    </main>
  )
}
