import type { Metadata } from 'next'
import { Schibsted_Grotesk, Martian_Mono } from 'next/font/google'
import './globals.css'

const schibstedGrotesk = Schibsted_Grotesk({
  variable: '--font-schibsted-grotesk',
  subsets: ['latin'],
})

const martianMono = Martian_Mono({
  variable: '--font-martian-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'DevEvent',
  description: "The Hub for every day event you musn't miss",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
      >
        {/* <h1 className={montserratAlternates.className}>Ini Monserat</h1> */}

        {/* <h2 className={geistMono.className}>Ini Geist</h2> */}

        {children}
      </body>
    </html>
  )
}
