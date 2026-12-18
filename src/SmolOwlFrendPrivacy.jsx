import { motion as Motion } from 'framer-motion'
import Seo from './components/Seo'

const privacyJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'PrivacyPolicy',
  name: 'Privacy Policy for Smol Owl Frend',
  url: 'https://www.projektlyoon.com/smolowlfrend/privacy',
  dateModified: '2026-12-18',
  publisher: {
    '@type': 'Person',
    name: 'Nikhil Yadav',
  },
  inLanguage: 'en',
}

const sections = [
  {
    "heading": "1. Information Processed by the App",
    "blocks": [
      {
        "subheading": "a) Camera and augmented reality",
        "text": "The app uses your iPhone camera, motion sensors and available depth information to display an augmented reality owl and find places for it to land. When supported and enabled, on-device models may estimate hands, body poses, people, surfaces and room objects so the owl can interact with its surroundings. These observations are used temporarily on your device. We do not receive camera frames, video, depth images or body landmarks, and the app does not identify people by name or facial identity."
      },
      {
        "subheading": "b) Information saved on your device",
        "text": "Smol Owl Frend keeps a local companion record so it can remember your owl and preferences. It may include:",
        "items": [
          "The optional name you choose for your owl",
          "Your owl’s personality, energy, trust, and interaction preferences",
          "Limited numerical counts and summaries of interactions, familiar surfaces and activities",
          "Sound, haptics, hand interaction, autonomous movement and perch memory settings",
          "The time the companion record was last saved"
        ]
      },
      {
        "subheading": "c) Optional room and perch memory",
        "text": "When you turn on Remember one perch, the app may save one ARKit room map, a perch position and limited spatial information about nearby surfaces and favored spots on your iPhone. The map can contain room geometry and spatial feature data. The app does not separately save camera photographs or video recordings. This feature is optional and is off by default."
      },
      {
        "subheading": "d) Contact information",
        "text": "If you contact us by email, we receive the email address, message and any information you voluntarily include. We use this information to respond to your inquiry."
      }
    ]
  },
  {
    "heading": "2. How the App Uses Information",
    "bullets": [
      "Show the owl in your surroundings and estimate suitable surfaces for movement and perching",
      "Respond to your interactions, treats and toys",
      "Remember your owl, its preferences and its interaction history locally",
      "Restore an optional saved perch when you return to your room"
    ]
  },
  {
    "heading": "3. Tracking, Ads, and Analytics",
    "paragraphs": [
      "Smol Owl Frend does not use advertising or third-party analytics SDKs, cross-app advertising tracking, a developer-operated account system or a cloud backend. We do not sell personal data. The app’s companion data and AR processing stay on your device."
    ]
  },
  {
    "heading": "4. Permissions and Sensitive Data",
    "paragraphs": [
      "Camera permission is required for the augmented reality room experience. You can revoke camera access in iPhone Settings, which prevents the AR room from operating. You can switch off hand contact and perching in the app settings. The current app does not request access to your microphone, contacts, photo library or precise location."
    ]
  },
  {
    "heading": "5. Data Sharing and Service Providers",
    "paragraphs": [
      "The app does not transmit the local companion record, camera input or saved room map to us or a multiplayer or cloud service. ARKit, RealityKit and the app’s on-device processing models operate on your iPhone. Apple may separately process App Store activity or system diagnostics under its own privacy policy and your device settings.",
      "If you contact us, our email service provider may process your correspondence to deliver and store the messages. We use correspondence to respond to your request and, where necessary, to comply with legal obligations."
    ]
  },
  {
    "heading": "6. Data Retention",
    "bullets": [
      "Your local companion record is retained until you erase it or remove the app and its data.",
      "The optional saved room map is replaced when a new perch is saved. It expires after seven days and is discarded when next accessed after that period. Turning off Remember one perch or erasing your owl removes the stored map.",
      "Camera frames, depth information and body landmarks used during AR play are temporary in-memory inputs; the app does not save them as a camera recording or interaction log.",
      "Support emails are retained as reasonably necessary to respond to the inquiry and meet any applicable legal obligations."
    ]
  },
  {
    "heading": "7. Your Choices and Data Deletion",
    "lead": "You can manage your information using the app and your iPhone settings.",
    "bullets": [
      "Use Settings → Privacy → Erase memories and start over to delete your local companion record and any saved room map.",
      "Turn off Remember one perch to remove the optional saved room map.",
      "Change camera permission through iPhone Settings.",
      "Uninstall the app to remove its local app data."
    ],
    "paragraphs": [
      "There is no app account or developer-hosted companion profile to delete. You may email us with questions or requests concerning information you have sent to us. Where applicable, you may have rights to access, correct, erase, restrict or object to the processing of your personal information, request portability, withdraw consent and lodge a complaint with your local data protection authority. We process support correspondence based on our legitimate interest in responding to inquiries and where necessary to comply with the law."
    ]
  },
  {
    "heading": "8. Children's Privacy",
    "paragraphs": [
      "The app does not ask users to create accounts or send us personal information, including information about children. If you believe a child has sent personal information to us through email, please contact us."
    ]
  },
  {
    "heading": "9. Security",
    "paragraphs": [
      "The app uses iOS file protection for its saved companion record and optional room map and marks that local storage directory as excluded from device backups. We take reasonable steps to protect information that we handle, while recognizing that no storage or communication method is completely secure."
    ]
  },
  {
    "heading": "10. Changes to This Policy",
    "paragraphs": [
      "We may update this Privacy Policy as the app or our data handling practices change. The last updated date will reflect the latest revision."
    ]
  }
]

function SmolOwlFrendPrivacy() {
  return (
    <div className="privacy-shell">
      <Seo
        title="Smol Owl Frend Privacy Policy | Projekt Lyoon"
        description="Privacy policy for Smol Owl Frend, covering on-device camera processing, optional AR room maps, companion data, permissions, and deletion."
        path="/smolowlfrend/privacy"
        type="article"
        jsonLd={privacyJsonLd}
      />
      <header className="privacy-nav">
        <a href="https://www.projektlyoon.com/" className="pill-link">
          Back to Home
        </a>
      </header>

      <Motion.main
        className="privacy-main"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <article className="policy-card">
          <h1>Privacy Policy for Smol Owl Frend</h1>
          <p className="updated-line">
            <strong>Last updated:</strong> December 18, 2026
          </p>
          <p>
            This Privacy Policy describes how <strong>Nikhil Yadav</strong> ("we," "our," or "us") handles information in the <strong>Smol Owl Frend</strong> iPhone app.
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

export default SmolOwlFrendPrivacy
