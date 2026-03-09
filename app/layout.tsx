import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'What Type of Transformation Leader Are You? | Brave Thinking Institute',
  description:
    'Discover your unique leadership style and how to build a career around it. Take the free quiz to uncover your transformation leader archetype.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {children}
        </div>
      </body>
    </html>
  )
}
