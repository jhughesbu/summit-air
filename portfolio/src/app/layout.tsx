import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/layout/Nav'
import { CursorSpotlight } from '@/components/ui/CursorSpotlight'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jack Hughes — Builder',
  description:
    'Jack Hughes builds things that ship — from AI voice agents to web products. Portfolio and projects.',
  openGraph: {
    title: 'Jack Hughes — Builder',
    description: 'Building AI systems and web products that actually ship.',
    url: 'https://jhughes.dev',
    siteName: 'Jack Hughes',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jack Hughes — Builder',
    description: 'Building AI systems and web products that actually ship.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg text-gray-100 font-sans antialiased">
        <CursorSpotlight />
        <Nav />
        {children}
      </body>
    </html>
  )
}
