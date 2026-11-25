'use client'

import { usePathname } from 'next/navigation'
import { AudioPlayer } from './AudioPlayer'

// Страницы, где кнопка звука сайта перекрывает свой интерфейс
const NO_AUDIO = ['/warmap']

export function ClientWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const showAudio = !NO_AUDIO.some((p) => pathname === p || pathname?.startsWith(p + '/'))
  return (
    <>
      {children}
      {showAudio && <AudioPlayer />}
    </>
  )
}
