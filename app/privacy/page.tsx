import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal-page'
import { SITE_INFO } from '@/lib/site-info'

export const metadata: Metadata = {
  title: 'Privacy Policy · ASTRO',
  description: 'What the ASTRO app collects, why, and how you can remove it.',
}

const { company, email, updated } = SITE_INFO

export default function PrivacyPage() {
  return (
    <LegalPage label="LEGAL" title="Privacy Policy" meta={`Last updated ${updated}`}>
      <p>
        This policy explains what the ASTRO app collects, why, and how you can remove it. The app is run by {company}.
        Contact: <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <b>Email address</b> and password, to sign you in. The password is stored only as a hash by our sign-in
          provider.
        </li>
        <li>
          <b>Nickname</b>, which other players see on the leaderboards.
        </li>
        <li>
          <b>Date of birth</b>, to confirm you are 21 or older. Only you can read it in the app.
        </li>
        <li>
          <b>Your cards and play</b>: which cards you registered, the Houses you pledged them to, your quiz results,
          points and badges.
        </li>
        <li>
          <b>A notification token</b> and your phone platform (iOS or Android), only if you turn notifications on.
        </li>
        <li>
          <b>IP address and time of code entries</b>, to stop people from guessing codes. We never store the code you
          typed. These records are deleted after 90 days.
        </li>
      </ul>
      <h2>What we do not collect</h2>
      <p>
        No location, no contacts, no photos, no advertising identifier. The app shows no ads and has no payments. We do
        not sell your data or share it for advertising.
      </p>
      <h2>Who handles the data for us</h2>
      <ul>
        <li>Supabase: database, sign-in, files.</li>
        <li>Expo, Apple and Google: delivery of notifications.</li>
        <li>Our email provider: the sign-up code and password reset emails.</li>
      </ul>
      <p>They process the data only to run the app.</p>
      <h2>How long we keep it</h2>
      <p>
        For as long as you have an account. When you delete your account, your email, nickname, date of birth,
        pledges, quiz results and notification tokens are removed. The cards you registered stay marked as registered,
        with no link to you, so the same code cannot be used again by someone else.
      </p>
      <h2>Your choices</h2>
      <ul>
        <li>Turn notifications off at any time in Profile.</li>
        <li>
          Delete your account in the app: Profile, then Delete account. See{' '}
          <Link href="/delete-account">how to delete your account</Link>.
        </li>
        <li>
          Ask for a copy of your data or a correction by writing to <a href={`mailto:${email}`}>{email}</a> from the
          email address of your account.
        </li>
      </ul>
      <h2>Age</h2>
      <p>
        The app is for adults aged 21 and over. We do not knowingly collect data from anyone younger. If you believe
        someone younger has an account, write to us and we will remove it.
      </p>
      <h2>Changes</h2>
      <p>
        If this policy changes, the date at the top changes and the app tells you at your next sign-in when the change
        matters.
      </p>
    </LegalPage>
  )
}
