import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { GetAppNote } from '@/components/get-app-note'
import { LEGAL_LINKS, SITE_INFO } from '@/lib/site-info'

interface LegalPageProps {
  label: string
  title: string
  meta?: string
  children: React.ReactNode
}

// Typography for the page body, matching the site's dark look (see app/community).
const BODY_STYLES = [
  'text-[#c8c8d0] text-sm md:text-base leading-relaxed',
  '[&_p]:mb-4',
  '[&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-mono [&_h2]:text-xs [&_h2]:md:text-sm [&_h2]:text-[#00d4ff] [&_h2]:tracking-[0.2em] [&_h2]:uppercase',
  '[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ul]:space-y-2',
  '[&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_ol]:space-y-2',
  '[&_b]:text-[#e8e8ec] [&_b]:font-semibold',
  '[&_a]:text-[#00d4ff] [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-[#e8e8ec]',
].join(' ')

export function LegalPage({ label, title, meta, children }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#050508] text-[#e8e8ec]">
      <Link
        href="/"
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full border border-white/20 hover:border-white/40 transition-all duration-300 group"
      >
        <ArrowLeft className="w-4 h-4 text-white group-hover:-translate-x-1 transition-transform duration-300" />
        <span className="text-sm font-medium text-white/90 group-hover:text-white">Back to Bridge</span>
      </Link>

      <header className="relative pt-28 pb-10 md:pt-36 md:pb-14 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#00d4ff]/15 via-[#050508] to-[#050508]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,212,255,0.12)_0%,transparent_70%)]" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#00d4ff]/50" />
            <span className="font-mono text-xs text-[#00d4ff] tracking-[0.3em]">{label}</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#00d4ff]/50" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter">{title}</h1>
          {meta && <p className="mt-4 font-mono text-xs text-[#6b6b7b] tracking-wider">{meta}</p>}
        </div>
      </header>

      <article className={`max-w-3xl mx-auto px-6 pb-20 ${BODY_STYLES}`}>{children}</article>

      <footer className="border-t border-[#1a1a24]">
        <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-6">
          <GetAppNote />
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#6b6b7b]">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[#e8e8ec] transition-colors duration-300">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="text-xs text-[#6b6b7b]">
            {SITE_INFO.company} ·{' '}
            <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#e8e8ec] transition-colors duration-300">
              {SITE_INFO.email}
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
