import type { Metadata } from 'next'
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['400', '600', '700', '800'],
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://fivetapp.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: { default: 'FiveTapp — Google Reviews on Autopilot', template: '%s | FiveTapp' },
  description: 'Turn happy customers into 5-star Google reviews. One QR code. Three taps. Reviews on autopilot. $19/month.',
  keywords: ['Google reviews', 'QR code reviews', 'review management', 'local business', 'review automation'],
  openGraph: {
    type: 'website',
    siteName: 'FiveTapp',
    title: 'FiveTapp — Google Reviews on Autopilot',
    description: 'Turn happy customers into 5-star Google reviews. One QR code. Three taps.',
    url: BASE,
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable} h-full`}>
      <body className="antialiased min-h-full flex flex-col">
        {children}
      </body>
    </html>
  )
}
