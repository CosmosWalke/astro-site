import { APP_COMING_SOON_TEXT } from '@/lib/site-info'

interface GetAppNoteProps {
  className?: string
}

/** "Get the app" notice. No store links until the apps are live. */
export function GetAppNote({ className = '' }: GetAppNoteProps) {
  return (
    <div className={className}>
      <div className="font-mono text-[10px] md:text-xs text-[#00d4ff] tracking-[0.2em] mb-1">
        GET THE APP
      </div>
      <p className="text-xs md:text-sm text-[#6b6b7b] leading-snug">{APP_COMING_SOON_TEXT}</p>
    </div>
  )
}
