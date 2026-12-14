import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { PRIVACY_HTML } from '@/lib/legal-content'
import { SITE_INFO } from '@/lib/site-info'

export const metadata: Metadata = {
  title: 'Privacy Policy · ASTRO',
  description: 'What ASTRO collects, why, what is kept on your device, and how you can remove it.',
}

// The text comes from the app repo (scripts/sync-legal.mjs), so the app's pages and this site show one text.
export default function PrivacyPage() {
  return (
    <LegalPage label="LEGAL" title="Privacy Policy" meta={`Last updated ${SITE_INFO.updated}`}>
      <div dangerouslySetInnerHTML={{ __html: PRIVACY_HTML }} />
    </LegalPage>
  )
}
