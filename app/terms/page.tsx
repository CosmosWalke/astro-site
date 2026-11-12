import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { SITE_INFO } from '@/lib/site-info'

export const metadata: Metadata = {
  title: 'Terms of Use · ASTRO',
  description: 'Terms of Use for the ASTRO app.',
}

const { company, email, termsVersion, updated, law } = SITE_INFO

export default function TermsPage() {
  return (
    <LegalPage label="LEGAL" title="Terms of Use" meta={`Version ${termsVersion} · Last updated ${updated}`}>
      <p>
        These terms are an agreement between you and {company} about the ASTRO app. By creating an account you accept
        them.
      </p>
      <h2>Who can use the app</h2>
      <p>
        You must be 21 or older. One person, one account. Keep your password to yourself; you are responsible for what
        happens in your account.
      </p>
      <h2>Card codes</h2>
      <ul>
        <li>Each printed code registers one card to one account, once.</li>
        <li>A registered card cannot be moved to another account.</li>
        <li>If you delete your account, its cards stay registered and their codes cannot be used again.</li>
        <li>
          Guessing codes, using codes from cards you do not hold, or using scripts and bots is not allowed. Code entry is
          rate limited.
        </li>
        <li>If a card was registered by mistake or its code was misused, we may cancel that registration.</li>
      </ul>
      <h2>The game</h2>
      <p>
        Pledges, the weekly quiz, points, ranks and badges are part of a game. They have no cash value and cannot be
        exchanged for anything. Seasons start and end, and we may change rules, balance or features to keep the game
        fair.
      </p>
      <h2>Fair play</h2>
      <p>
        Do not cheat, do not interfere with the service, do not use a nickname that is hateful, sexual or pretends to be
        someone else. We may rename, suspend or close accounts that break these rules.
      </p>
      <h2>Content</h2>
      <p>
        The cards, art, stories, video and the ASTRO name belong to {company} and its licensors. You may view them in
        the app for your own enjoyment. You may not copy, republish or sell them.
      </p>
      <h2>No sales in the app</h2>
      <p>The app is free. It sells nothing and contains no offers of goods.</p>
      <h2>Availability</h2>
      <p>
        We work to keep the app running but cannot promise it will always be available or free of errors. The app is
        provided as it is. To the extent the law allows, {company} is not liable for indirect or incidental losses from
        using it.
      </p>
      <h2>Ending</h2>
      <p>
        You can stop at any time by deleting your account in Profile. We may end or suspend access if these terms are
        broken.
      </p>
      <h2>Law</h2>
      <p>These terms are governed by the laws of {law}.</p>
      <h2>Changes and contact</h2>
      <p>
        When these terms change, the version at the top changes and the app asks you to accept the new version.
        Questions: <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  )
}
