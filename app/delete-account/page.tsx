import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { SITE_INFO } from '@/lib/site-info'

export const metadata: Metadata = {
  title: 'Delete your ASTRO account · ASTRO',
  description: 'How to delete your ASTRO account and its data.',
}

const { email } = SITE_INFO

export default function DeleteAccountPage() {
  return (
    <LegalPage label="ACCOUNT" title="Delete your ASTRO account">
      <p>You can delete your account and its data at any time.</p>
      <h2>In the app</h2>
      <ol>
        <li>Open the app and sign in.</li>
        <li>Tap the Profile icon at the top.</li>
        <li>
          Tap <b>Delete account</b> and confirm.
        </li>
      </ol>
      <h2>Without the app</h2>
      <p>
        Write to <a href={`mailto:${email}?subject=Delete%20my%20ASTRO%20account`}>{email}</a> from the email address
        of your account with the subject &quot;Delete my ASTRO account&quot;. We delete it within 30 days.
      </p>
      <h2>What is deleted</h2>
      <p>Your email, nickname, date of birth, pledges, quiz results, points, badges and notification tokens.</p>
      <h2>What is kept</h2>
      <p>
        The cards you registered stay marked as registered, with no link to you, so their codes cannot be used again.
        Records of code entries (IP address and time, never the code) are deleted after 90 days.
      </p>
    </LegalPage>
  )
}
