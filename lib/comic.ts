// Комикс на сайте: выпуски и их страницы. Новый выпуск добавляется сюда одной записью.

export interface ComicPage {
  /** имя файла без расширения в /public/comic/<issue>/ ; рядом лежит уменьшенная копия с окончанием -m */
  file: string
  /** подпись в счётчике */
  label: string
  /** разворот на две страницы одним рисунком */
  spread?: boolean
  w: number
  h: number
}

export interface ComicIssue {
  id: string
  series: string
  number: string
  title: string
  pageCount: number
  pages: ComicPage[]
}

const single = (n: number): ComicPage => ({
  file: `p${String(n).padStart(2, '0')}`,
  label: String(n),
  w: 1400,
  h: 2100,
})

export const VOID_ONE: ComicIssue = {
  id: 'void-1',
  series: 'The Void',
  number: 'Issue One',
  title: 'From the Darkness',
  pageCount: 33,
  pages: [
    { file: 'p00', label: 'Cover', w: 1400, h: 2100 },
    ...[1, 2, 3, 4, 5, 6, 7].map(single),
    { file: 'p08-09', label: '8 and 9', spread: true, w: 2725, h: 2100 },
    ...Array.from({ length: 24 }, (_, i) => single(i + 10)),
  ],
}

export const pageSrc = (issue: ComicIssue, page: ComicPage, small = false) =>
  `/comic/${issue.id}/${page.file}${small ? '-m' : ''}.webp`

// Экраны для компьютера: по две страницы рядом, разворот идёт один
export function spreadsOf(issue: ComicIssue): number[][] {
  const views: number[][] = []
  let i = 0
  while (i < issue.pages.length) {
    const next = issue.pages[i + 1]
    if (issue.pages[i].spread || !next || next.spread) {
      views.push([i])
      i += 1
    } else {
      views.push([i, i + 1])
      i += 2
    }
  }
  return views
}
