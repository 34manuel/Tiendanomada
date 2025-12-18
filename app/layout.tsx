import type { Metadata } from 'next'
import { Montserrat, Inter } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-montserrat',
})

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Hombre Nómada - Tecnología, Cuidado y Estilo para el Hombre en Movimiento',
  description: 'Productos inteligentes, prácticos y premium para mejorar tu día a día: gadgets, movilidad, grooming, EDC y accesorios de carácter.',
  keywords: 'hombre, gadgets, grooming, EDC, movilidad, lifestyle masculino, productos premium',
  authors: [{ name: 'Hombre Nómada' }],
  openGraph: {
    title: 'Hombre Nómada',
    description: 'Tecnología, Cuidado y Estilo para el Hombre en Movimiento',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="font-inter bg-negro-carbon text-blanco-puro antialiased">
        {children}
      </body>
    </html>
  )
}
