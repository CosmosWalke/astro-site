// Карта войны: готовая сборка из site/war_map/v2 лежит в public/warmap и показывается целиком.
// Прогресс игрока хранится на устройстве (localStorage), входа нет.
import { SiteTabs } from '@/components/ui/mobile-menu'

export default function WarMapPage() {
  return (
    <main className="fixed inset-0 flex flex-col bg-black">
      <header className="flex h-11 shrink-0 items-center justify-between border-b border-white/10 px-4">
        <a href="/" aria-label="ASTRO home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/astro-wordmark-white.png" alt="ASTRO" className="h-4 w-auto" />
        </a>
        <SiteTabs variant="inline" />
        <a
          href="/cargobay"
          className="font-mono text-[11px] tracking-[0.25em] text-white/70 transition-colors hover:text-white lg:hidden"
        >
          PRODUCTS
        </a>
      </header>
      <iframe src="/warmap/map.html" title="ASTRO · The War Map" className="min-h-0 w-full flex-1 border-0" />
    </main>
  )
}
