import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ThemeProvider } from '@/components/providers/dark-mode-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    template: '%s | UPS Consulting Ltd',
    default: 'UPS Consulting Ltd - Physical Planning, GIS & Land Surveyors in Nairobi'
  },
  description: 'Leading Physical Planning, GIS Specialists, and Land Surveyors in Nairobi. NEMA licensed EIA, Environmental Audit, GIS mapping, land subdivisions, and large format printing services in Kenya.',
  keywords: [
    'Physical Planning Nairobi', 'GIS Specialists Kenya', 'Land Surveyors Nairobi', 
    'EIA Kenya', 'Environmental Audit', 'NEMA License', 'Master Plans Nairobi',
    'Land Subdivisions Kenya', 'GIS Mapping', 'Remote Sensing', 'Large Format Printing',
    'Change of Use Nairobi', 'Ruiru Consultants', 'Kiambu Planning Services'
  ],
  authors: [{ name: 'UPS Consulting Ltd' }],
  openGraph: {
    title: 'UPS Consulting Ltd - Physical Planning, GIS & Land Surveyors in Nairobi',
    description: 'Leading Physical Planning, GIS Specialists, and Land Surveyors in Nairobi. NEMA licensed EIA, Environmental Audit, GIS mapping, and land subdivision services.',
    type: 'website',
    locale: 'en_KE',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://upsconsulting.co.ke',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background font-sans antialiased`}>
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}