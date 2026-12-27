import { motion as Motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Seo from './components/Seo'

const privacyJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'PrivacyPolicy',
  name: 'Privacy Policy for Unkind',
  url: 'https://www.projektlyoon.com/privacy',
  dateModified: '2026-12-27',
  publisher: {
    '@type': 'Person',
    name: 'Nikhil Yadav',
  },
  inLanguage: 'en',
}

const sections = [
  {
    heading: '1. Information We Collect',
    blocks: [
      {
        subheading: 'a) Information stored on your device',
        items: [
          'Display name',
          'Selected avatar',
          'Language and audio preferences',
          'Card artwork preference (for example robot deck toggle)',
          'Recent emoji/GIF reactions and a locally generated anonymous KLIPY customer ID',
          'Local match history for up to your previous 10 completed matches',
        ],
        text: 'Unkind stores gameplay and settings data locally on your device, including:',
      },
      {
        subheading: 'b) Information used for online play',
        items: [
          'Anonymous account identifier (Firebase UID)',
          'Display name and avatar selection',
          'Room/match data (room code, seat/color assignment, ready/start status)',
          'Live game state, actions, and short-lived in-game emoji/GIF reactions (up to 20 recent reactions, 15-second expiry)',
        ],
        text: 'When you use online matchmaking or friend rooms, Unkind uses Firebase services and processes:',
      },
      {
        subheading: 'c) Service-provider, diagnostics, and optional feature data',
        text: 'Our backend provider (Google Firebase) may process technical/network metadata needed to operate and secure the service (for example IP/device/network information), as well as app diagnostics, analytics events (such as screen views and app startup), crash reports, performance traces, and App Check integrity signals when enabled. When you use GIF search or sharing in reactions, Unkind sends your query, locale, GIF share events, and an anonymous generated customer ID to KLIPY (api.klipy.com / static.klipy.com). When Global Arena backfills an open seat with a bot, the app requests generated bot display names from cuename.com (no personal player data is sent).',
      },
    ],
  },
  {
    heading: '2. How We Use Information',
    lead: 'We use data only to:',
    bullets: [
      'Authenticate players anonymously',
      'Match players and create/join rooms',
      'Synchronize multiplayer game state in real time',
      'Save user settings/preferences',
      'Operate, secure, monitor stability, and maintain core game functionality',
    ],
  },
  {
    heading: '3. Tracking, Ads, and Analytics',
    bullets: [
      'Unkind does not use third-party advertising SDKs.',
      'Unkind does not use cross-app tracking for advertising.',
      'Unkind does not sell personal data.',
      'Unkind uses Firebase Analytics, Crashlytics, and Performance Monitoring for app diagnostics, screen views, startup metrics, and crash reporting.',
    ],
  },
  {
    heading: '4. Permissions and Sensitive Data',
    paragraphs: [
      'Unkind does not require contacts, photos, or location for core gameplay.',
      'If platform-level permissions appear on a device build, they are not used by us to collect personal content unless explicitly needed for a feature and disclosed in-app.',
    ],
  },
  {
    heading: '5. Data Sharing',
    lead: 'We share data only with service providers required to run the app:',
    bullets: [
      'Google Firebase (authentication, real-time multiplayer backend, analytics, crash reporting, performance monitoring, and App Check when enabled)',
      'KLIPY (GIF search, delivery, and share reporting when you use in-game GIF reactions)',
      'CueName (cuename.com, to generate random bot display names in public matchmaking lobbies)',
    ],
    paragraphs: ['We do not share personal data with data brokers.'],
  },
  {
    heading: '6. Data Retention',
    bullets: [
      'Local settings remain on your device until you clear app data or uninstall.',
      'Multiplayer/session records are retained in backend systems as needed for game operation, integrity, and troubleshooting.',
    ],
  },
  {
    heading: '7. Your Choices and Account Deletion',
    lead: 'Inside the app, you can use the Delete Data / Delete Account option in Settings to:',
    bullets: [
      'Delete your anonymous account (when supported by the auth session), and',
      'Clear locally stored app data from your device.',
    ],
  },
  {
    heading: '8. Children\'s Privacy',
    paragraphs: ['Unkind is not directed to children under 13 (or equivalent minimum age in your region). We do not knowingly collect personal data from children.'],
  },
  {
    heading: '9. Security',
    paragraphs: ['We use reasonable technical measures and established backend providers to protect data. No method of transmission or storage is 100% secure.'],
  },
  {
    heading: '10. Changes to This Policy',
    paragraphs: ['We may update this Privacy Policy from time to time. The Last updated date will reflect the latest revision.'],
  },
]

function Privacy() {
  return (
    <div className="privacy-shell">
      <Seo
        title="Unkind Privacy Policy | Projekt Lyoon"
        description="Privacy policy for the Unkind mobile app, covering local settings, Firebase multiplayer data, tracking, permissions, account deletion, and contact details."
        path="/privacy"
        type="article"
        jsonLd={privacyJsonLd}
      />
      <header className="privacy-nav">
        <Link to="/" className="pill-link">
          Back to Home
        </Link>
      </header>

      <Motion.main
        className="privacy-main"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <article className="policy-card">
          <h1>Privacy Policy for Unkind</h1>
          <p className="updated-line">
            <strong>Last updated:</strong> December 27, 2026
          </p>
          <p>
            This Privacy Policy describes how <strong>Nikhil Yadav</strong> ("we," "our," or "us") handles information in the <strong>Unkind</strong> mobile app.
          </p>

          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>

              {section.lead ? <p>{section.lead}</p> : null}

              {section.blocks
                ? section.blocks.map((block) => (
                    <div key={block.subheading} className="policy-block">
                      <h3>{block.subheading}</h3>
                      <p>{block.text}</p>
                      {block.items ? (
                        <ul>
                          {block.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))
                : null}

              {section.paragraphs
                ? section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                : null}

              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section>
            <h2>11. Contact</h2>
            <p>For privacy questions or requests, contact:</p>
            <ul>
              <li>
                <strong>Name:</strong> Nikhil Yadav
              </li>
              <li>
                <strong>Email:</strong>{' '}
                <a href="mailto:projektlyoon@gmail.com">projektlyoon@gmail.com</a>
              </li>
            </ul>
          </section>
        </article>
      </Motion.main>
    </div>
  )
}

export default Privacy
