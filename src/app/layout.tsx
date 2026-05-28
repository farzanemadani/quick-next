import type { Metadata } from 'next'

import { siteConfig } from '@/shared/config/site'
import { Footer } from '@/widgets/footer'
import { Header } from '@/widgets/header'

import './globals.css'

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
