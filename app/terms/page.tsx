import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { TERMS_HTML } from '@/lib/legal-content'
import { SITE_INFO } from '@/lib/site-info'

export const metadata: Metadata = {
  title: 'Terms of Use · ASTRO',
  description: 'Terms of Use for the ASTRO app, the ASTRO game and this website.',
}

const { termsVersion, updated } = SITE_INFO

// The text comes from the app repo (scripts/sync-legal.mjs), so the app's pages and this site show one text.
export default function TermsPage() {
  return (
    <LegalPage label="LEGAL" title="Terms of Use" meta={`Version ${termsVersion} · Last updated ${updated}`}>
      <div dangerouslySetInnerHTML={{ __html: TERMS_HTML }} />
    </LegalPage>
  )
}
