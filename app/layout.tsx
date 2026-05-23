import type { Metadata } from 'next'
import './globals.css'
import { ToastContainer } from 'react-toastify'

export const metadata: Metadata = {
  title: 'GoshenSprings Real Estate',
  icons : '/logo.jpg',
  description: 'Discover exceptional properties in the world\'s most coveted locations. GoshenSprings connects discerning buyers with their perfect homes.',
  keywords: 'luxury real estate, premium properties, high-end homes, exclusive listings',
  openGraph: {
    title: 'GoshenSpringsLuxury Real Estate',
    description: 'Discover exceptional properties in the world\'s most coveted locations.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <ToastContainer 
        theme='dark'
        position='bottom-left'/>
        </body>
    </html>
  )
}
