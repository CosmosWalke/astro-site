'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { MobileMenu } from '@/components/ui/mobile-menu'
import { SectionLinks, CARDS_TILE, WAR_MAP_TILE } from '@/components/section-links'
import { pageSrc, spreadsOf, type ComicIssue } from '@/lib/comic'

const isWide = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches

// Читатель комикса. На телефоне страницы идут лентой сверху вниз, на компьютере по две рядом с листанием.
export function ComicReader({ issue }: { issue: ComicIssue }) {
  const views = useMemo(() => spreadsOf(issue), [issue])
  const last = issue.pages.length - 1
  const storeKey = `astro-comic-${issue.id}`

  // страница, на которой сейчас читатель (номер в списке страниц)
  const [page, setPage] = useState(0)
  // место, где остановились в прошлый раз
  const [resume, setResume] = useState<number | null>(null)
  // кнопки сайта прячутся, пока листаешь вниз, чтобы не закрывать рисунок
  const [chrome, setChrome] = useState(true)
  const touched = useRef(false)
  const stripRef = useRef<HTMLDivElement>(null)

  const view = Math.max(0, views.findIndex((v) => v.includes(page)))

  useEffect(() => {
    const saved = Number(window.localStorage.getItem(storeKey))
    if (Number.isInteger(saved) && saved > 0 && saved < last) setResume(saved)
  }, [storeKey, last])

  // запоминаем место только после того, как человек сам начал читать
  useEffect(() => {
    if (!touched.current) return
    window.localStorage.setItem(storeKey, String(page))
  }, [page, storeKey])

  // дошли до сохранённого места сами: подсказка больше не нужна
  useEffect(() => {
    if (resume !== null && page >= resume) setResume(null)
  }, [page, resume])

  // лента: какая страница сейчас посередине экрана
  useEffect(() => {
    const root = stripRef.current
    if (!root) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !isWide()) setPage(Number((e.target as HTMLElement).dataset.page))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    root.querySelectorAll('[data-page]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [issue])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - lastY) < 8) return
      if (y > 40) touched.current = true
      setChrome(y < lastY || y < 80)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goView = useCallback(
    (v: number) => {
      const next = Math.min(Math.max(v, 0), views.length - 1)
      touched.current = true
      setPage(views[next][0])
    },
    [views],
  )

  const finish = () => document.getElementById('comic-end')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  // стрелки на клавиатуре листают развороты
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isWide() || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight') goView(view + 1)
      if (e.key === 'ArrowLeft') goView(view - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goView, view])

  // соседние развороты подгружаем заранее, чтобы листалось без паузы
  useEffect(() => {
    if (!isWide()) return
    for (const v of [views[view + 1], views[view - 1]]) {
      v?.forEach((i) => {
        const img = new Image()
        img.src = pageSrc(issue, issue.pages[i])
      })
    }
  }, [view, views, issue])

  const jumpTo = (i: number) => {
    touched.current = true
    setResume(null)
    if (isWide()) {
      setPage(i)
      window.scrollTo({ top: 0 })
    } else {
      document.querySelector(`[data-page="${i}"]`)?.scrollIntoView({ block: 'start' })
    }
  }

  const readAgain = () => {
    touched.current = true
    setPage(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const shown = views[view].map((i) => issue.pages[i])
  const viewLabel =
    shown.length === 2
      ? shown[0].label === 'Cover'
        ? `Cover and page ${shown[1].label}`
        : `Pages ${shown[0].label} and ${shown[1].label}`
      : shown[0].label === 'Cover'
        ? 'Cover'
        : `${shown[0].spread ? 'Pages' : 'Page'} ${shown[0].label}`
  const current = issue.pages[page]
  const pageLabel = current.label === 'Cover' ? 'Cover' : `${current.label.replace(' and ', ', ')} / ${issue.pageCount}`
  const progress = last ? page / last : 0
  const resumeLabel = resume !== null ? issue.pages[resume].label.replace(' and 9', '') : ''

  return (
    <main className="min-h-screen bg-[#050508] text-white">
      <style>{`@keyframes comicIn { from { opacity: 0; } to { opacity: 1; } }`}</style>

      <div className={`transition-opacity duration-300 ${chrome ? '' : 'pointer-events-none opacity-0'}`}>
        <MobileMenu />
        <Link
          href="/"
          aria-label="Back to Bridge"
          className="group fixed left-4 top-6 z-50 flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2 backdrop-blur-md transition-all duration-300 hover:border-white/40 md:left-6"
        >
          <ArrowLeft className="h-4 w-4 text-white transition-transform duration-300 group-hover:-translate-x-1" />
          <span className="hidden text-sm font-medium text-white/90 group-hover:text-white md:inline">Back to Bridge</span>
        </Link>
      </div>

      {/* Телефон: лента */}
      <div className="lg:hidden">
        <header className="px-5 pb-8 pt-28 text-center">
          <p className="font-mono text-[11px] tracking-[0.4em] text-[#00d4ff]">
            {issue.series.toUpperCase()} · {issue.number.toUpperCase()}
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tighter">{issue.title}</h1>
          <p className="mt-3 text-sm text-white/65">{issue.pageCount} pages. Scroll down to read.</p>
        </header>
        <div ref={stripRef} className="mx-auto max-w-2xl">
          {issue.pages.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={p.file}
              data-page={i}
              src={pageSrc(issue, p, true)}
              srcSet={`${pageSrc(issue, p, true)} ${Math.round((p.w * 1350) / p.h)}w, ${pageSrc(issue, p)} ${p.w}w`}
              sizes="(min-width: 672px) 672px, 100vw"
              width={p.w}
              height={p.h}
              alt={p.label === 'Cover' ? `${issue.series}, ${issue.number}: cover` : `${issue.series}, ${issue.number}: page ${p.label}`}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full scroll-mt-0 bg-black"
            />
          ))}
        </div>
        {/* счётчик страниц */}
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
          <div className="flex justify-start px-3 pb-2">
            <span className="rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-white/85 backdrop-blur-md">
              {pageLabel}
            </span>
          </div>
          <div className="h-[3px] bg-white/10">
            <div className="h-full bg-[#00d4ff] transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Компьютер: разворот на весь экран */}
      <section className="hidden h-[100svh] min-h-[560px] flex-col px-6 pb-4 pt-24 lg:flex" aria-label={`${issue.series}, ${issue.number}`}>
        <div className="relative min-h-0 flex-1">
          <div key={view} className="flex h-full items-center justify-center" style={{ animation: 'comicIn 0.3s ease-out both' }}>
            {shown.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.file}
                src={pageSrc(issue, p)}
                width={p.w}
                height={p.h}
                alt={p.label === 'Cover' ? `${issue.series}, ${issue.number}: cover` : `${issue.series}, ${issue.number}: page ${p.label}`}
                className="h-full w-auto max-w-full object-contain shadow-[0_0_60px_rgba(0,0,0,0.8)]"
                style={{ maxWidth: shown.length === 2 ? '50%' : '100%' }}
              />
            ))}
          </div>
          {/* клик по левой или правой половине листает */}
          <button
            type="button"
            aria-label="Previous pages"
            disabled={view === 0}
            onClick={() => goView(view - 1)}
            className="group absolute inset-y-0 left-0 flex w-1/2 cursor-pointer items-center justify-start disabled:cursor-default"
          >
            <span className="rounded-full border border-white/20 bg-black/60 p-3 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-disabled:hidden">
              <ChevronLeft className="h-6 w-6" />
            </span>
          </button>
          <button
            type="button"
            aria-label={view === views.length - 1 ? 'Finish' : 'Next pages'}
            onClick={() => (view === views.length - 1 ? finish() : goView(view + 1))}
            className="group absolute inset-y-0 right-0 flex w-1/2 cursor-pointer items-center justify-end"
          >
            <span className="rounded-full border border-white/20 bg-black/60 p-3 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
              <ChevronRight className="h-6 w-6" />
            </span>
          </button>
        </div>

        <div className="mx-auto mt-4 grid w-full max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-6">
          <p className="truncate font-mono text-[11px] tracking-[0.25em] text-white/55">
            {issue.series.toUpperCase()} · {issue.number.toUpperCase()} · {issue.title.toUpperCase()}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goView(view - 1)}
              disabled={view === 0}
              aria-label="Previous pages"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white/60 disabled:opacity-25 disabled:hover:border-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[11rem] text-center font-mono text-xs tracking-[0.2em] text-white/85" aria-live="polite">
              {viewLabel.toUpperCase()}
              <span className="text-white/45"> / {issue.pageCount}</span>
            </span>
            {view === views.length - 1 ? (
              <button
                type="button"
                onClick={finish}
                className="flex h-10 items-center gap-2 rounded-full bg-[#00d4ff] px-5 font-mono text-[11px] font-bold tracking-[0.2em] text-black"
              >
                FINISH
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => goView(view + 1)}
                aria-label="Next pages"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white/60"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
          <p className="text-right text-xs text-white/45">Arrow keys or click a page to turn</p>
        </div>
        <div className="mx-auto mt-3 h-[3px] w-full max-w-5xl overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-[#00d4ff] transition-[width] duration-300" style={{ width: `${(view / (views.length - 1)) * 100}%` }} />
        </div>
      </section>

      {/* Продолжить с места, где остановились */}
      {resume !== null && (
        <div className="fixed inset-x-0 bottom-8 z-50 flex justify-center px-4 lg:bottom-24">
          <div className="flex items-center gap-1 rounded-full border border-[#00d4ff]/50 bg-black/85 py-1.5 pl-5 pr-1.5 shadow-[0_0_30px_rgba(0,212,255,0.25)] backdrop-blur-md">
            <button type="button" onClick={() => jumpTo(resume)} className="font-mono text-[11px] tracking-[0.18em] text-white">
              CONTINUE FROM PAGE {resumeLabel.toUpperCase()}
            </button>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setResume(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Конец выпуска: куда идти дальше */}
      <div id="comic-end" className="relative bg-[#050508]">
        <section className="mx-auto max-w-3xl px-5 pb-4 pt-16 text-center md:pt-24">
          <p className="font-mono text-[11px] tracking-[0.4em] text-[#00d4ff]">END OF {issue.number.toUpperCase()}</p>
          <h2 className="mt-4 text-4xl font-black tracking-tighter md:text-6xl">Now pick your side.</h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-white/70 md:text-base">
            Five Houses are fighting over Astro. Read who they are and choose the one you stand with.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/houses"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#00d4ff] px-7 font-mono text-xs font-bold tracking-[0.2em] text-black transition-transform duration-300 hover:scale-[1.03]"
            >
              MEET THE FIVE HOUSES
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={readAgain}
              className="inline-flex min-h-[48px] items-center rounded-full border border-white/20 px-6 font-mono text-xs tracking-[0.2em] text-white/85 transition-colors duration-300 hover:border-white/50 hover:text-white"
            >
              READ AGAIN
            </button>
          </div>
        </section>
        <SectionLinks tiles={[CARDS_TILE, WAR_MAP_TILE]} kicker="KEEP EXPLORING" />
        <div className="h-10" aria-hidden="true" />
      </div>
    </main>
  )
}
