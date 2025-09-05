import type React from "react"
import type { Metadata } from "next"
import { Michroma, Old_Standard_TT, Whisper } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"

const michroma = Michroma({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-michroma",
  display: "swap",
})

const oldStandardTT = Old_Standard_TT({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-old-standard-tt",
  display: "swap",
})

const whisper = Whisper({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-whisper",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Zyra - AI-Powered Product Search Engine",
  description: "Discover unique items instantly with our AI-powered gift recommender",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Lacquer&display=swap" rel="stylesheet" />
      </head>
      <body className={`font-sans ${michroma.variable} ${oldStandardTT.variable} ${whisper.variable} antialiased font-['Inter']`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
