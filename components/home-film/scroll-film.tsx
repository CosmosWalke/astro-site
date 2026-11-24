'use client'

import { useEffect, useRef, useState } from 'react'

// Фильм на прокрутке: кадры рисуются на canvas, прокрутка управляет плёнкой
const FRAME_COUNT = 481
const FRAME_W = 720
const FRAME_H = 1280
const frameSrc = (i: number) => `/film/home/f_${String(i + 1).padStart(4, '0')}.jpg`

// Память: в распакованном виде держим только окно кадров вокруг текущего (один кадр ≈ 3.7 МБ).
// Остальной фильм лежит сжатым (весь ≈ 26 МБ). Иначе быстрая прокрутка роняет вкладку на телефоне.
const AHEAD = 10 // сколько кадров распаковываем в каждую сторону от текущего
const KEEP = 14 // дальше этого кадры выгружаются
const MAX_DECODES = 4 // одновременных распаковок
const LOAD_CONCURRENCY = 6

interface Beat {
  in: number
  peak: number
  hold: number
  out: number
}

// Появление текста по ходу фильма (доли прокрутки 0..1)
const BEATS: Beat[] = [
  { in: -0.1, peak: 0, hold: 0.04, out: 0.1 },
  { in: 0.15, peak: 0.2, hold: 0.27, out: 0.33 },
  { in: 0.42, peak: 0.47, hold: 0.53, out: 0.59 },
  { in: 0.88, peak: 0.94, hold: 2, out: 3 }, // финал: не гаснет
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

    const blobs: (Blob | undefined)[] = new Array(FRAME_COUNT)
    const bitmaps = new Map<number, ImageBitmap>()
    const decoding = new Set<number>()
    let center = 0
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

    // Ближайший уже распакованный кадр; если такого нет, на экране остаётся прежний
    const nearestBitmap = (idx: number) => {
      for (let d = 0; d <= KEEP; d++) {
        if (bitmaps.has(idx - d)) return idx - d
        if (bitmaps.has(idx + d)) return idx + d
      }
      return -1
    }

    const draw = (idx: number, force = false) => {
      const use = nearestBitmap(idx)
      if (use < 0) return
      if (use === displayed && !force) return
      const src = bitmaps.get(use)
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

    const decodeOne = (i: number) => {
      const blob = blobs[i]
      if (!blob) return
      decoding.add(i)
      createImageBitmap(blob)
        .then((b) => {
          decoding.delete(i)
          if (!alive || Math.abs(i - center) > KEEP) {
            b.close()
            return
          }
          bitmaps.set(i, b)
          if (i === 0) {
            setFirstFrameReady(true)
            ;(window as unknown as { __ready?: boolean }).__ready = true
          }
          if (nearestBitmap(Math.round(current)) === i) draw(Math.round(current), true)
        })
        .catch(() => decoding.delete(i))
    }

    // Каждый кадр: выгружаем далёкие кадры и распаковываем ближайшие недостающие, не больше MAX_DECODES разом
    const ensureBitmaps = (c: number) => {
      center = c
      for (const k of Array.from(bitmaps.keys())) {
        if (Math.abs(k - c) > KEEP) {
          bitmaps.get(k)?.close()
          bitmaps.delete(k)
        }
      }
      for (let d = 0; d <= AHEAD && decoding.size < MAX_DECODES; d++) {
        for (const i of d === 0 ? [c] : [c + d, c - d]) {
          if (decoding.size >= MAX_DECODES) break
          if (i < 0 || i >= FRAME_COUNT) continue
          if (bitmaps.has(i) || decoding.has(i) || !blobs[i]) continue
          decodeOne(i)
        }
      }
    }

    // Загрузка кадров сжатыми: сначала начало фильма, остальное потоком
    let nextToLoad = 0
    let inFlight = 0
    const pump = () => {
      while (alive && inFlight < LOAD_CONCURRENCY && nextToLoad < FRAME_COUNT) {
        const i = nextToLoad++
        inFlight++
        fetch(frameSrc(i))
          .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
          .then((blob) => {
            blobs[i] = blob
          })
          .catch(() => {})
          .finally(() => {
            inFlight--
            pump()
          })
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
      // В конце фильма низ кадра уходит в цвет страницы, чтобы не было линии стыка
      if (shadeRef.current) shadeRef.current.style.opacity = String(Math.max(0, Math.min(1, (p - 0.9) / 0.1)))

      const nextPhase: FilmPhase = over < -80 ? 'after' : 'dark'
      if (nextPhase !== phase) {
        phase = nextPhase
        onPhaseChange?.(nextPhase)
      }
      raf = requestAnimationFrame(tick)
    }

    // Счётчики для проверки памяти (читаются тестом, на работу не влияют)
    ;(window as unknown as { __film?: unknown }).__film = { bitmaps: () => bitmaps.size, decoding: () => decoding.size }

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
      blobs.length = 0
    }
  }, [onPhaseChange])

  const setBeat = (i: number) => (el: HTMLDivElement | null) => {
    beatRefs.current[i] = el
  }

  return (
    <div ref={driverRef} className="relative h-[660vh]">
      <div ref={stageRef} className="fixed inset-x-0 top-0 h-[100lvh] w-full overflow-hidden bg-[#0a0820] will-change-transform">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full transition-opacity duration-700"
          style={{ opacity: firstFrameReady ? 1 : 0 }}
          aria-hidden="true"
        />
        {/* Затемнение сверху и снизу, чтобы текст читался */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/35" />
        <div ref={shadeRef} className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-transparent to-[#050508] opacity-0" />

        <div ref={setBeat(0)} className="film-beat absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="mb-4 font-mono text-[11px] tracking-[0.45em] text-[#f4c56a] md:text-xs">ENTER THE ASTROVERSE</p>
          <h1 className="m-0">
            <span className="sr-only">ASTRO</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/astro-logo-white.png"
              alt=""
              className="mx-auto w-[72vw] max-w-[620px] drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] md:w-[38vw]"
            />
          </h1>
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

        <div ref={setBeat(3)} className="film-beat absolute inset-x-0 top-[13%] px-6 text-center opacity-0 md:top-0 md:bottom-0 md:left-[7%] md:right-auto md:flex md:max-w-[30vw] md:flex-col md:justify-center md:px-0 md:text-left">
          <p className="mb-3 font-mono text-[11px] tracking-[0.4em] text-[#f4c56a]">FROM THE VOID</p>
          <h2 className="film-display mx-auto max-w-[12ch] text-4xl leading-[0.95] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.7)] md:mx-0 md:text-6xl">
            Now it fits in your hand.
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
