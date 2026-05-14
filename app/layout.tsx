import type React from "react"
import type { Metadata } from "next"
import { Fjalla_One, Cantarell } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const fjallaOne = Fjalla_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fjalla",
})

const cantarell = Cantarell({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-cantarell",
})

export const metadata: Metadata = {
  title: "Dott.ssa Federica Franchi — Biologa Nutrizionista",
  description: "Consulenze nutrizionali personalizzate a Milano. Gestione del peso, nutrizione sportiva, benessere.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className={`${fjallaOne.variable} ${cantarell.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
