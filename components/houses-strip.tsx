import Link from 'next/link'
import { HOUSES } from '@/lib/houses'

// Пять гербов в ряд: вход на страницу Домов с любой страницы сайта
export function HousesStrip({ kicker = 'NEW TO ASTRO?', title = 'Meet the five Houses', line = 'Five Houses fight over Astro. Tap a House to read who they are.' }: { kicker?: string; title?: string; line?: string }) {
  return (
    <section className="mx-auto max-w-7xl border-t border-white/5 px-4 py-14 md:px-8 md:py-20">
      <p className="mb-3 text-center font-mono text-[11px] tracking-[0.4em] text-[#00d4ff]">{kicker}</p>
      <h2 className="text-center text-3xl font-black tracking-tighter text-white md:text-5xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-center text-sm text-white/70">{line}</p>
      <div className="mt-8 grid grid-cols-5 gap-2 md:gap-5">
        {HOUSES.map((h) => (
          <Link
            key={h.id}
            href={`/houses#${h.id}`}
            className="group rounded-2xl border border-white/10 bg-black p-2 text-center transition-colors duration-300 hover:border-white/40 md:rounded-3xl md:p-5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/houses/${h.id}.webp`} alt={`${h.name} emblem`} loading="lazy" className="mx-auto aspect-square w-full max-w-[200px] object-contain transition-transform duration-500 group-hover:scale-105" />
            <span className="mt-1 block font-mono text-[8px] tracking-[0.08em] md:mt-3 md:text-xs md:tracking-[0.22em]" style={{ color: h.color }}>
              {h.name.toUpperCase()}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
