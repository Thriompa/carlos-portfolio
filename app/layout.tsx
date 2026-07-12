import type { Metadata } from 'next'
import { Gloock, Familjen_Grotesk } from 'next/font/google'
import { MotionConfig } from 'framer-motion'
import './globals.css'

const display = Gloock({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const sans = Familjen_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const SITE = 'https://carlosmansour.com'
const TITLE = 'Carlos Mansour — Full-Stack Developer, AI Automation & Video'
const DESCRIPTION =
  "I'm Carlos, a full-stack developer in Dubai. I build websites and SaaS end to end, automate the boring work with n8n, and make AI videos with any avatar."

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'Carlos Mansour',
  authors: [{ name: 'Carlos Mansour', url: SITE }],
  creator: 'Carlos Mansour',
  publisher: 'Carlos Mansour',
  keywords: [
    'Carlos Mansour',
    'full-stack developer Dubai',
    'web developer Dubai',
    'freelance developer Dubai',
    'n8n automation',
    'AI automation specialist',
    'AI video creator',
    'AI UGC ads',
    'Next.js developer',
    'SaaS developer',
    'hire a developer Dubai',
  ],
  alternates: { canonical: SITE },
  openGraph: {
    type: 'profile',
    firstName: 'Carlos',
    lastName: 'Mansour',
    username: 'carlosmansour',
    url: SITE,
    siteName: 'Carlos Mansour',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: 'Carlos Mansour',
      description: DESCRIPTION,
      inLanguage: 'en',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}/#profilepage`,
      url: SITE,
      name: TITLE,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#carlos` },
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': `${SITE}/#carlos`,
      name: 'Carlos Mansour',
      givenName: 'Carlos',
      familyName: 'Mansour',
      url: SITE,
      image: `${SITE}/me/headshot.png`,
      email: 'carlos1010.peter@gmail.com',
      jobTitle: 'Full-Stack Web Developer',
      description:
        'Full-stack developer in Dubai who builds websites and SaaS end to end, wires up n8n AI automations, and creates AI videos with any avatar.',
      knowsAbout: [
        'Full-Stack Web Development',
        'Next.js',
        'React',
        'Node.js',
        'n8n',
        'AI Automation',
        'AI Video',
        'Prompt Engineering',
        'SaaS',
      ],
      knowsLanguage: ['English', 'French', 'Arabic'],
      address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
      sameAs: ['https://www.linkedin.com/in/carlos-mansour-263464399'],
      worksFor: {
        '@type': 'Organization',
        name: 'Independent',
      },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans bg-bg text-fg antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  )
}
