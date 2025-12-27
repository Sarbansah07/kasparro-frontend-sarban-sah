import React from 'react'
import Link from 'next/link'

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="container-app py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Kasparro
        </Link>
        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-slate-700 hover:text-slate-900 transition">
            Home
          </Link>
          <Link href="/platform" className="text-slate-700 hover:text-slate-900 transition">
            Platform
          </Link>
          <Link href="/about" className="text-slate-700 hover:text-slate-900 transition">
            About
          </Link>
        </nav>
        <Link href="/app/dashboard" className="text-blue-600 font-medium hover:text-blue-700 transition">
          Dashboard →
        </Link>
      </div>
    </header>
  )
}
