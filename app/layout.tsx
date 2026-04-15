import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Nexus AI",
  description: "The AI platform that thinks ahead",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}