import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Dancing_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap'
})

const dancing = Dancing_Script({ 
  subsets: ["latin"],
  variable: '--font-dancing',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Happy Birthday Varshooo ❤️',
  description: 'A romantic birthday surprise made with love',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#1a0a10',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dancing.variable}`}>
      <body className="font-sans antialiased bg-background overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
