import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Political Revolution Party | People Before Power',
  description: 'A reform-driven political movement advocating justice, equality, transparent governance, and constitutional values for a stronger India.',
  generator: 'v0.app',
  keywords: ['political reform', 'India', 'democracy', 'justice', 'equality', 'freedom', 'PRP', 'Political Revolution Party'],
  authors: [{ name: 'Political Revolution Party' }],
  openGraph: {
    title: 'Political Revolution Party | People Before Power',
    description: 'A reform-driven political movement advocating justice, equality, transparent governance, and constitutional values for a stronger India.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Political Revolution Party | People Before Power',
    description: 'A reform-driven political movement advocating justice, equality, transparent governance, and constitutional values for a stronger India.',
  },
  icons: {
    icon: '/images/prp-logo.png',
    apple: '/images/prp-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a2e5a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        <Toaster richColors position="top-center" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
