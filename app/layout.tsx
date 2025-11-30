import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import ScrollToAnchor from '@/components/ScrollToAnchor'

export const metadata: Metadata = {
  title: 'Dataset Generator',
  description: 'Generate custom datasets with various data types',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <ScrollToAnchor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}


