// Shared values for the app store pages (terms, privacy, delete account, support).
// Source of truth: astra/app/web-pages/site.json in the app repo. Keep both in sync.

export const SITE_INFO = {
  company: 'ASTRO Universe',
  email: 'support@astrouniverses.com',
  termsVersion: '2026-11',
  updated: 'November 10, 2026',
  law: 'the State of California, USA',
} as const

export interface LegalLink {
  label: string
  href: string
}

export const LEGAL_LINKS: readonly LegalLink[] = [
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Delete account', href: '/delete-account' },
  { label: 'Support', href: '/support' },
]

export const APP_COMING_SOON_TEXT = 'The ASTRO app is coming to the App Store and Google Play.'
