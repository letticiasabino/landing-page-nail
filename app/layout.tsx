import type { Metadata } from 'next'
import { Poppins, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Studio Nails | Nail Designer Premium',
  description: 'Transforme suas unhas em obras de arte. Atendimento personalizado, materiais de alta qualidade e acabamento impecável. Agende seu horário.',
  keywords: 'nail designer, unhas, manicure, nail art, alongamento, esmaltação em gel, unhas decoradas',
  openGraph: {
    title: 'Studio Nails | Nail Designer Premium',
    description: 'Transforme suas unhas em obras de arte. Experiência premium em cada detalhe.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Studio Nails | Nail Designer Premium',
    description: 'Transforme suas unhas em obras de arte. Experiência premium em cada detalhe.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#8B5CF6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background scroll-smooth">
      <body className={`${poppins.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
