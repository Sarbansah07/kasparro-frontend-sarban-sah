import type { Metadata } from 'next'
import '@/globals.css'

export const metadata: Metadata = {
  title: 'Kasparro - AI-Native SEO & Brand Intelligence',
  description: 'Understand how AI-first search engines see your brand',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
