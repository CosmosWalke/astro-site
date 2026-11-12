import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal-page'
import { SITE_INFO } from '@/lib/site-info'

export const metadata: Metadata = {
  title: 'Support · ASTRO',
  description: 'Help with the ASTRO app.',
}

const { email } = SITE_INFO

export default function SupportPage() {
  return (
    <LegalPage label="HELP" title="Support">
      <p>
        Write to <a href={`mailto:${email}`}>{email}</a>. Tell us the email address of your account and what happened.
        Do not send your password.
      </p>
      <h2>Common questions</h2>
      <p>
        <b>The app says my code does not exist.</b> Check the ten characters on the card. There is no letter O, I, L or
        U in any code: use zero and one.
      </p>
      <p>
        <b>The app says the card belongs to someone else.</b> Each code works once. Write to us with a photo of the card
        front and back.
      </p>
      <p>
        <b>The sign-up email did not arrive.</b> Check the spam folder, then tap &quot;Send the code again&quot; in the
        app.
      </p>
      <p>
        <b>How do I delete my account?</b> See <Link href="/delete-account">Delete your account</Link>.
      </p>
    </LegalPage>
  )
}
