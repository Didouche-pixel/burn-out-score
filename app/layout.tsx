import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Burn-out Score',
  description:
    'Testez votre niveau de burn-out professionnel grâce à 12 questions. Résultats personnalisés et conseils adaptés à votre situation.',
  openGraph: {
    title: 'Burn-out Score',
    description: 'Évaluez votre niveau de burn-out en 2 minutes',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="bg-[#0f0f0f] text-white min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
