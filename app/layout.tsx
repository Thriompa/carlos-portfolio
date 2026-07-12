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
  title: 'Carlos Mansour — Full-Stack Web Developer | AI Automation Specialist | AI Video Creator',
  description:
    "Hi, I'm Carlos. I build full-stack products, n8n AI automation workflows, and AI videos with any avatar — end to end, myself, from Dubai.",
  keywords: [
    'full-stack developer',
    'AI automation specialist',
    'AI video creator',
    'n8n workflows',
    'AI UGC ads',
    'Next.js developer',
    'Dubai developer',
    'Carlos Mansour',
  ],
  authors: [{ name: 'Carlos Mansour' }],
  openGraph: {
    title: 'Carlos Mansour — Full-Stack Web Developer | AI Automation Specialist | AI Video Creator',
    description: "Hi, I'm Carlos. Full-stack products, AI automations, and AI videos — built end to end, myself.",
    type: 'website',
  },
}

// dark is the main mode; light only if the visitor chose it
const themeScript = `(function(){try{if(localStorage.getItem('theme')!=='light'){document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})()`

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
