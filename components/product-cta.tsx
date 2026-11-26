import Link from 'next/link'

const INSTAGRAM_URL = 'https://www.instagram.com/enter.astroverse'

// Следующий шаг на продуктовой странице: подписка, коллекция карт и карта войны
export function ProductCta() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-2.5 md:px-6 md:py-3 rounded-full bg-[#00d4ff] text-black text-sm md:text-base font-bold tracking-wide hover:bg-white transition-colors duration-300"
      >
        Follow on Instagram
      </a>
      <Link
        href="/cards"
        className="px-5 py-2.5 md:px-6 md:py-3 rounded-full border border-white/40 text-white text-sm md:text-base font-bold tracking-wide hover:border-[#00d4ff] hover:text-[#00d4ff] transition-colors duration-300"
      >
        See the cards
      </Link>
      <Link
        href="/warmap"
        className="px-5 py-2.5 md:px-6 md:py-3 rounded-full border border-white/40 text-white text-sm md:text-base font-bold tracking-wide hover:border-[#00d4ff] hover:text-[#00d4ff] transition-colors duration-300"
      >
        Open the War Map
      </Link>
    </div>
  )
}
