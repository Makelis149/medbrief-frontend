import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'MedBrief - Healthcare Practice Management',
  description: 'Multi-disciplinary healthcare platform for patient management, scheduling, and clinical documentation',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#2A9D8F',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
