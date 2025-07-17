import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cultbox',
  description: 'Cultbox',
  generator: 'Cultbox',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
