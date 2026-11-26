'use client'

import { useEffect, useRef, useState } from 'react'

// Фоновый ролик, который начинает качаться только рядом с экраном и останавливается, когда уходит с него.
// Нужен на длинных страницах: обычный autoPlay тянет все ролики сразу при заходе.
export function LazyVideo({
  src,
  className,
  style,
  videoRef,
  poster,
  rootMargin = '300px 0px',
}: {
  src: string
  className?: string
  style?: React.CSSProperties
  videoRef?: React.MutableRefObject<HTMLVideoElement | null>
  // картинка, которая видна, пока ролик не начал играть
  poster?: string
  rootMargin?: string
}) {
  const ref = useRef<HTMLVideoElement | null>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  useEffect(() => {
    if (near) ref.current?.play().catch(() => {})
  }, [near, src])

  return (
    <video
      ref={(el) => {
        ref.current = el
        if (videoRef) videoRef.current = el
      }}
      src={near ? src : undefined}
      preload="none"
      poster={poster}
      loop
      muted
      playsInline
      className={className}
      style={style}
    />
  )
}
