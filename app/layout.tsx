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

export const metadata: Metadata = {
  title: 'Carlos Mansour — Full-Stack Web Developer & AI Expert',
  description:
    'Carlos Mansour is a full-stack web developer and AI expert in Dubai, building modern websites, AI-powered SaaS, landing pages, and automation workflows.',
  keywords: [
    'full-stack developer',
    'web developer',
    'AI expert',
    'AI automation',
    'Next.js developer',
    'SaaS developer',
    'Dubai developer',
    'Carlos Mansour',
  ],
  authors: [{ name: 'Carlos Mansour' }],
  openGraph: {
    title: 'Carlos Mansour — Full-Stack Web Developer & AI Expert',
    description: 'Full-stack developer building modern websites, AI-powered SaaS, and automation workflows.',
    type: 'website',
  },
}

const themeScript = `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans bg-bg text-fg antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  )
}
