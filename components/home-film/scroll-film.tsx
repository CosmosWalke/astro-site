'use client'

import { useEffect, useRef, useState } from 'react'

// Фильм на прокрутке: кадры рисуются на canvas, прокрутка управляет плёнкой
const FRAME_COUNT = 361
const FRAME_W = 720
const FRAME_H = 1280
const frameSrc = (i: number) => `/film/home/f_${String(i + 1).padStart(4, '0')}.jpg`

const AHEAD = 16 // сколько кадров держим декодированными вокруг текущего
const KEEP = 22
const LOAD_CONCURRENCY = 8

interface Beat {
  in: number
  peak: number
  hold: number
  out: number
}

// Появление текста по ходу фильма (доли прокрутки 0..1)
const BEATS: Beat[] = [
  { in: -0.1, peak: 0, hold: 0.05, out: 0.13 },
  { in: 0.2, peak: 0.27, hold: 0.4, out: 0.48 },
  { in: 0.56, peak: 0.63, hold: 0.76, out: 0.84 },
]

function beatAlpha(b: Beat, p: number) {
  if (p < b.in || p > b.out) return 0
  if (p < b.peak) return (p - b.in) / Math.max(1e-4, b.peak - b.in)
  if (p <= b.hold) return 1
  return 1 - (p - b.hold) / Math.max(1e-4, b.out - b.hold)
}

export type FilmPhase = 'dark' | 'light' | 'after'

export function ScrollFilm({ onPhaseChange }: { onPhaseChange?: (phase: FilmPhase) => void }) {
  const driverRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const beatRefs = useRef<(HTMLDivElement | null)[]>([])
  const hintRef = useRef<HTMLDivElement>(null)
  const shadeRef = useRef<HTMLDivElement>(null)
  const [firstFrameReady, setFirstFrameReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const driver = driverRef.current
    if (!canvas || !driver) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const images: (HTMLImageElement | undefined)[] = new Array(FRAME_COUNT)
    const bitmaps = new Map<number, ImageBitmap>()
    const decoding = new Set<number>()
    let bmpCenter = -999
    let displayed = -1
    let current = 0
    let raf = 0
    let alive = true
    let phase: FilmPhase = 'dark'
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Вспомогательные холсты: размытый фон и кадр с мягкими краями (для широких экранов)
    const tiny = document.createElement('canvas')
    tiny.width = 18
    tiny.height = 32
    const tinyCtx = tiny.getContext('2d')
    const feather = document.createElement('canvas')
    feather.width = FRAME_W
    feather.height = FRAME_H
    const featherCtx = feather.getContext('2d')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      displayed = -1
    }

    const nearestLoaded = (idx: number) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (images[idx - d]) return idx - d
        if (images[idx + d]) return idx + d
      }
      return -1
    }

    const draw = (idx: number, force = false) => {
      const use = bitmaps.has(idx) ? idx : nearestLoaded(idx)
      if (use < 0) return
      if (use === displayed && !force) return
      const src: CanvasImageSource | undefined = bitmaps.get(use) ?? images[use]
      if (!src) return
      displayed = use
      const cw = canvas.width
      const ch = canvas.height
      const viewAspect = cw / ch

      if (viewAspect <= 0.8) {
        // Телефон: вертикальный фильм заполняет экран
        const s = Math.max(cw / FRAME_W, ch / FRAME_H)
        const w = FRAME_W * s
        const h = FRAME_H * s
        ctx.drawImage(src, (cw - w) / 2, (ch - h) / 2, w, h)
        return
      }

      // Широкий экран: размытый фон из того же кадра, поверх кадр целиком с мягкими краями
      if (tinyCtx && featherCtx) {
        tinyCtx.drawImage(src, 0, 0, tiny.width, tiny.height)
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(tiny, 0, 0, cw, ch)

        featherCtx.globalCompositeOperation = 'source-over'
        featherCtx.clearRect(0, 0, FRAME_W, FRAME_H)
        featherCtx.drawImage(src, 0, 0, FRAME_W, FRAME_H)
        const g = featherCtx.createLinearGradient(0, 0, FRAME_W, 0)
        g.addColorStop(0, 'rgba(0,0,0,0)')
        g.addColorStop(0.22, 'rgba(0,0,0,1)')
        g.addColorStop(0.78, 'rgba(0,0,0,1)')
        g.addColorStop(1, 'rgba(0,0,0,0)')
        featherCtx.globalCompositeOperation = 'destination-in'
        featherCtx.fillStyle = g
        featherCtx.fillRect(0, 0, FRAME_W, FRAME_H)

        // Кадр чуть шире своей «честной» ширины, чтобы кристалл был крупнее
        const h = ch * 1.12
        const w = h * (FRAME_W / FRAME_H)
        ctx.drawImage(feather, (cw - w) / 2, (ch - h) / 2, w, h)
      }
    }

    const ensureBitmaps = (center: number) => {
      if (Math.abs(center - bmpCenter) < 3) return
      bmpCenter = center
      const lo = Math.max(0, center - AHEAD)
      const hi = Math.min(FRAME_COUNT - 1, center + AHEAD)
      for (let i = lo; i <= hi; i++) {
        const img = images[i]
        if (bitmaps.has(i) || decoding.has(i) || !img) continue
        decoding.add(i)
        createImageBitmap(img)
          .then((b) => {
            decoding.delete(i)
            if (!alive || Math.abs(i - bmpCenter) > KEEP) {
              b.close()
              return
            }
            bitmaps.set(i, b)
            if (i === Math.round(current)) draw(i, true)
          })
          .catch(() => decoding.delete(i))
      }
      for (const k of Array.from(bitmaps.keys())) {
        if (k < center - KEEP || k > center + KEEP) {
          bitmaps.get(k)?.close()
          bitmaps.delete(k)
        }
      }
    }

    // Загрузка кадров: сначала начало фильма, остальное потоком
    let nextToLoad = 0
    let inFlight = 0
    const pump = () => {
      while (alive && inFlight < LOAD_CONCURRENCY && nextToLoad < FRAME_COUNT) {
        const i = nextToLoad++
        inFlight++
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          images[i] = img
          inFlight--
          if (i === 0) {
            setFirstFrameReady(true)
            draw(0, true)
            ;(window as unknown as { __ready?: boolean }).__ready = true
          }
          bmpCenter = -999
          pump()
        }
        img.onerror = () => {
          inFlight--
          pump()
        }
        img.src = frameSrc(i)
      }
    }

    const tick = () => {
      if (!alive) return
      const r = driver.getBoundingClientRect()
      const span = r.height - window.innerHeight
      const p = span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0

      // Сцена закреплена на экране, пока идёт фильм, и уезжает вверх вместе с его концом
      const stage = stageRef.current
      const over = r.bottom - window.innerHeight
      if (stage) {
        stage.style.transform = over < 0 ? `translateY(${over}px)` : 'none'
        stage.style.visibility = r.bottom <= 0 ? 'hidden' : 'visible'
      }
      const target = p * (FRAME_COUNT - 1)
      current = reduced ? target : current + (target - current) * 0.16
      if (Math.abs(target - current) < 0.02) current = target
      const idx = Math.round(current)
      ensureBitmaps(idx)
      draw(idx)

      BEATS.forEach((b, i) => {
        const el = beatRefs.current[i]
        if (!el) return
        const a = beatAlpha(b, p)
        el.style.opacity = String(a)
        el.style.transform = `translateY(${(1 - a) * 18}px)`
        el.style.visibility = a > 0.01 ? 'visible' : 'hidden'
      })
      if (hintRef.current) hintRef.current.style.opacity = String(Math.max(0, 1 - p / 0.04))
      // К белой вспышке затемнение уходит, иначе белый кадр выглядит серым
      if (shadeRef.current) shadeRef.current.style.opacity = String(Math.max(0, Math.min(1, 1 - (p - 0.84) / 0.08)))

      const nextPhase: FilmPhase = over < -window.innerHeight * 0.7 ? 'after' : current / (FRAME_COUNT - 1) > 0.9 ? 'light' : 'dark'
      if (nextPhase !== phase) {
        phase = nextPhase
        onPhaseChange?.(nextPhase)
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    pump()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      bitmaps.forEach((b) => b.close())
      bitmaps.clear()
    }
  }, [onPhaseChange])

  const setBeat = (i: number) => (el: HTMLDivElement | null) => {
    beatRefs.current[i] = el
  }

  return (
    <div ref={driverRef} className="relative h-[520vh]">
      <div ref={stageRef} className="fixed inset-x-0 top-0 h-[100lvh] w-full overflow-hidden bg-[#0a0820] will-change-transform">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full transition-opacity duration-700"
          style={{ opacity: firstFrameReady ? 1 : 0 }}
          aria-hidden="true"
        />
        {/* Затемнение сверху и снизу, чтобы текст читался */}
        <div ref={shadeRef} className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/45" />

        <div ref={setBeat(0)} className="film-beat absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="mb-4 font-mono text-[11px] tracking-[0.45em] text-[#f4c56a] md:text-xs">ENTER THE ASTROVERSE</p>
          <h1 className="film-display text-[22vw] leading-[0.85] text-white md:text-[13vw]">ASTRO</h1>
          <p className="mt-5 max-w-xs text-sm text-white/75 md:max-w-md md:text-base">
            Cards, a comic saga and the Astro Kit lineup. One universe.
          </p>
        </div>

        <div ref={setBeat(1)} className="film-beat absolute inset-x-0 bottom-[16%] px-6 text-center opacity-0 md:top-0 md:bottom-0 md:left-[7%] md:right-auto md:flex md:max-w-[30vw] md:flex-col md:justify-center md:px-0 md:text-left">
          <p className="mb-3 font-mono text-[11px] tracking-[0.4em] text-[#f4c56a]">THE VOID</p>
          <h2 className="film-display mx-auto max-w-[14ch] text-4xl leading-[0.95] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.7)] md:mx-0 md:text-6xl">
            One crystal woke up in the dark.
          </h2>
        </div>

        <div ref={setBeat(2)} className="film-beat absolute inset-x-0 bottom-[9%] px-6 text-center opacity-0 md:top-0 md:bottom-0 md:left-[7%] md:right-auto md:flex md:max-w-[30vw] md:flex-col md:justify-center md:px-0 md:text-left">
          <p className="mb-3 font-mono text-[11px] tracking-[0.4em] text-[#f4c56a]">ASTRO</p>
          <h2 className="film-display mx-auto max-w-[14ch] text-4xl leading-[0.95] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.7)] md:mx-0 md:text-6xl">
            Five Houses went to war for it.
          </h2>
        </div>

        <div
          ref={hintRef}
          className="pointer-events-none absolute inset-x-0 bottom-7 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.35em] text-white/70"
        >
          <span>SCROLL</span>
          <span className="block h-8 w-px animate-pulse bg-white/60" />
        </div>
      </div>
    </div>
  )
}
