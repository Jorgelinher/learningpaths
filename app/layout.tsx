import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AdSenseScript from '@/components/monetization/AdSenseScript'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LearningPaths - Aprende Cualquier Habilidad con los Mejores Recursos Gratuitos',
  description: 'Rutas de aprendizaje curadas por expertos que organizan el mejor contenido gratuito de internet. Aprende programación, diseño, marketing y más sin gastar un centavo.',
  keywords: ['aprender gratis', 'cursos gratuitos', 'programación', 'diseño', 'marketing digital', 'data science', 'rutas de aprendizaje'],
  authors: [{ name: 'LearningPaths Team' }],
  openGraph: {
    title: 'LearningPaths - Aprende Cualquier Habilidad Gratis',
    description: 'Rutas de aprendizaje curadas con los mejores recursos gratuitos de internet',
    type: 'website',
    locale: 'es_ES',
    url: 'https://learningpaths.io',
    siteName: 'LearningPaths',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LearningPaths - Aprende Cualquier Habilidad Gratis',
    description: 'Rutas de aprendizaje curadas con los mejores recursos gratuitos',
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <AdSenseScript />
      </head>
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}

