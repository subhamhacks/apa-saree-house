import type { Metadata } from 'next'
import { Bodoni_Moda } from 'next/font/google' // Import the font
import './globals.css'

// Configure the font with a CSS variable
const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bodoni',
})

export const metadata: Metadata = {
  title: 'APA SAREE HOUSE',
  description: 'Authentic handwoven sarees from Odisha.',
  // You can add your favicon here later
  // icons: { icon: "/favicon.ico" },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      {/* Apply the font variable and a base text color */}
      <body className={`${bodoni.variable} font-bodoni bg-brand-white text-gray-800`}>
        {children}
      </body>
    </html>
  )
}