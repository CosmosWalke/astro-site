'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { MobileMenu } from '@/components/ui/mobile-menu'
import { SectionLinks, CARDS_TILE, WAR_MAP_TILE } from '@/components/section-links'
import { HOUSES } from '@/lib/houses'

// какая часть вертикального арта видна на широком экране
const HOUSE_BG_POSITION: Record<string, string> = {
  federation: '50% 30%',
  vorkhan: '50% 28%',
  mercanti: '50% 22%',
  vergent: '50% 45%',
  ophus: '50% 40%',
}

const thumbOf = (src: string) => encodeURI(src.replace('/cards/', '/cards/thumb/'))

export default function HousesPage() {
  const [activeId, setActiveId] = useState(HOUSES[0].id)
  // фон мира Дома грузим, когда Дом открыли; остальные докачиваем чуть позже, чтобы переключение было без паузы
  const [bgReady, setBgReady] = useState<string[]>([HOUSES[0].id])
  useEffect(() => {
    setBgReady((r) => (r.includes(activeId) ? r : [...r, activeId]))
  }, [activeId])
  useEffect(() => {
    const t = setTimeout(() => setBgReady(HOUSES.map((h) => h.id)), 3000)
    return () => clearTimeout(t)
  }, [])

  // Адрес вида /houses#vorkhan открывает сразу нужный Дом
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace('#', '')
      if (HOUSES.some((h) => h.id === id)) setActiveId(id)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const select = (id: string) => {
    setActiveId(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  const index = HOUSES.findIndex((h) => h.id === activeId)
  const house = HOUSES[index]
  const next = HOUSES[(index + 1) % HOUSES.length]

  const goNext = () => {
    select(next.id)
    document.getElementById('house-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="min-h-screen bg-[#050508] text-white">
      <style>{`@keyframes houseIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }`}</style>
      {/* Фон: мир выбранного Дома (канонный арт трейлера), затемнён, чтобы текст читался */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {HOUSES.filter((h) => bgReady.includes(h.id)).map((h) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={h.id}
            src={`/houses/bg/${h.id}.webp`}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${h.id === activeId ? 'opacity-100' : 'opacity-0'}`}
            style={{ objectPosition: HOUSE_BG_POSITION[h.id] }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/70 via-[#050508]/72 to-[#050508]/90" />
      </div>
      <MobileMenu />
      <Link
        href="/"
        aria-label="Back to Bridge"
        className="group fixed left-4 top-6 z-50 flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2 backdrop-blur-md transition-all duration-300 hover:border-white/40 md:left-6"
      >
        <ArrowLeft className="h-4 w-4 text-white transition-transform duration-300 group-hover:-translate-x-1" />
        <span className="hidden text-sm font-medium text-white/90 group-hover:text-white md:inline">Back to Bridge</span>
      </Link>

      {/* Заголовок */}
      <div className="relative z-10 overflow-hidden px-4 pb-8 pt-28 text-center md:pb-12 md:pt-36">
        <div
          className="pointer-events-none absolute inset-0 transition-[background] duration-700"
          style={{ background: `radial-gradient(ellipse at top, ${house.color}26 0%, transparent 65%)` }}
        />
        <div className="relative">
          <p className="mb-4 font-mono text-[11px] tracking-[0.4em] text-[#00d4ff]">THE FIVE HOUSES</p>
          <h1 className="text-5xl font-black tracking-tighter md:text-7xl">Five Houses. One war.</h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-white/70 md:text-base">
            All five want Astro. Each has its own way to get it. Pick a House and read its story.
          </p>
        </div>
      </div>

      {/* Выбор Дома */}
      <div id="house-tabs" role="tablist" aria-label="Houses" className="relative z-10 mx-auto grid max-w-4xl scroll-mt-24 grid-cols-5 gap-2 px-3 md:gap-4 md:px-8">
        {HOUSES.map((h) => {
          const on = h.id === activeId
          return (
            <button
              key={h.id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="house-panel"
              onClick={() => select(h.id)}
              className={`rounded-2xl border bg-black p-1.5 text-center transition-all duration-300 md:rounded-3xl md:p-4 ${on ? '' : 'border-white/10 opacity-60 hover:opacity-100'}`}
              style={on ? { borderColor: h.color, boxShadow: `0 0 28px ${h.color}40` } : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/houses/${h.id}.webp`} alt="" className="mx-auto aspect-square w-full object-contain" />
              <span
                className="mt-1 block font-mono text-[8px] tracking-[0.06em] md:mt-2 md:text-xs md:tracking-[0.2em]"
                style={{ color: on ? h.color : 'rgba(255,255,255,0.7)' }}
              >
                {h.name.toUpperCase()}
              </span>
            </button>
          )
        })}
      </div>

      {/* Брифинг Дома */}
      <section
        id="house-panel"
        role="tabpanel"
        key={house.id}
        className="relative z-10 mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-16"
        style={{ animation: 'houseIn 0.45s ease-out both' }}
      >
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div className="relative mx-auto w-full max-w-[280px] md:max-w-none">
            <div className="absolute inset-0 rounded-full blur-3xl" style={{ background: `${house.color}33` }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/houses/${house.id}.webp`}
              alt={`${house.name} emblem`}
              className="relative aspect-square w-full rounded-3xl border bg-black object-contain"
              style={{ borderColor: `${house.color}55` }}
            />
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-white/60">{house.fullName.toUpperCase()}</p>
            <h2 className="mt-2 text-5xl font-black tracking-tighter md:text-7xl" style={{ color: house.color }}>
              {house.name}
            </h2>
            <p className="mt-4 font-mono text-xs tracking-[0.18em] text-white/85 md:text-sm">{house.motto.toUpperCase()}</p>
            <p className="mt-1 text-xs text-white/55">{house.mottoEn}</p>
            <p className="mt-7 text-2xl font-bold tracking-tight md:text-3xl">{house.tagline}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">{house.story}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/warmap"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 font-mono text-xs font-bold tracking-[0.2em] text-black transition-transform duration-300 hover:scale-[1.03]"
                style={{ background: house.color }}
              >
                SWEAR TO THIS HOUSE
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 px-6 font-mono text-xs tracking-[0.2em] text-white/85 transition-colors duration-300 hover:border-white/50 hover:text-white"
              >
                NEXT: {next.name.toUpperCase()}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Карты Дома */}
        <div className="mt-12 md:mt-16">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.3em]" style={{ color: house.color }}>
              CARDS OF THIS HOUSE
            </p>
            <Link href={`/cards?house=${house.id}`} className="text-xs text-white/60 underline underline-offset-4 hover:text-white">
              Open in Cards
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 md:grid-cols-5 md:gap-5">
            {house.cards.map((c) => (
              <Link key={c.id} href={`/cards?card=${c.id}`} className="group block">
                <div className="overflow-hidden rounded-xl border border-white/10 transition-colors duration-300 group-hover:border-white/50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbOf(c.img)}
                    alt={`${c.name} card`}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold leading-tight text-white md:text-sm">{c.name}</p>
                <p className="font-mono text-[10px] tracking-[0.2em] text-white/50">{c.kind.toUpperCase()}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-[#050508]">
        <SectionLinks tiles={[CARDS_TILE, WAR_MAP_TILE]} kicker="KEEP EXPLORING" />
        <div className="h-10" aria-hidden="true" />
      </div>
    </main>
  )
}
