import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

// Блок карты на About: живой кадр настоящей карты войны и переход на неё
export function MapSection() {
  return (
    <section id="world" className="relative overflow-hidden bg-[#050508] py-16 md:py-32">
      <div className="relative z-10 mx-auto mb-10 max-w-7xl px-4 md:mb-14 md:px-8">
        <div className="mb-6 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#00d4ff]/50" />
          <span className="font-mono text-xs tracking-[0.3em] text-[#00d4ff]">&gt; SECTION_003</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#00d4ff]/50" />
        </div>
        <h2 className="text-center text-4xl font-bold md:text-6xl">
          <span className="text-[#e8e8ec]">THE WAR </span>
          <span className="text-[#00d4ff]">MAP</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-sm text-[#9a9aa8] md:text-base">
          Five Houses fight for one world. Swear your cards to a House and watch the front move.
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
        <Link
          href="/warmap"
          aria-label="Open the War Map"
          className="group relative block overflow-hidden rounded-xl border border-[#00d4ff]/30 transition-colors duration-300 hover:border-[#00d4ff]"
        >
          <video
            src="/warmap/loop_wide.mp4"
            poster="/warmap/loop_wide_poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="block aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] md:aspect-[16/9]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/80 via-transparent to-transparent" />
          <div className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-[#00d4ff]/50" />
          <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-[#00d4ff]/50" />
          <div className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-[#00d4ff]/50" />
          <div className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-[#00d4ff]/50" />
          <div className="absolute inset-x-0 bottom-0 flex justify-center pb-8 md:pb-10">
            <span className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#00d4ff] bg-black/70 px-7 font-mono text-xs font-bold tracking-[0.2em] text-[#00d4ff] backdrop-blur-md transition-all duration-300 group-hover:bg-[#00d4ff] group-hover:text-black">
              OPEN THE WAR MAP
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  )
}
