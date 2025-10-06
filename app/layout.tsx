
import "./globals.css"
import Link from "next/link"
import type { ReactNode } from "react"

export const metadata = {
  title: "SynterraLink",
  description: "Соединяем интеллект и планету",
}

function Navbar() {
  return (
    <header className="border-b border-slate-800">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="text-lg font-bold text-accent">SYNTERRALINK</Link>
        <nav className="flex gap-4 text-slate-300">
          <Link href="/ideas">Проекты</Link>
          <Link href="/ai">AI Zone</Link>
          <Link href="/community">Community</Link>
          <Link href="/team">Команда</Link>
          <Link href="/about">О нас</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-16">
      <div className="container py-8 text-sm text-slate-400 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} SynterraLink</span>
        <div className="flex gap-4">
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.instagram.com/synterralink.global/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  )
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Navbar />
        <main className="container py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
