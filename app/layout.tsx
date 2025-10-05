import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VL Drive - File Sharing Service',
  description: 'The File Sharing Service, Made By Perpelix!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  )
}
