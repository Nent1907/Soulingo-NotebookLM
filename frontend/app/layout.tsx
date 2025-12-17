import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinguaClone AI | Dijital İkizinizle Dil Öğrenin',
  description: 'Yapay zeka destekli, kişiselleştirilmiş dil eğitim platformu. Kendi yüz ve ses klonunuzla İngilizce öğrenin.',
  keywords: ['dil öğrenme', 'yapay zeka', 'avatar', 'ingilizce', 'ai clone'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
