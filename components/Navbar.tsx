'use client'
import { useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Logo size="md" />

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4B5563]">
          <a href="#features" className="hover:text-[#111827] transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-[#111827] transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-[#111827] transition-colors">Pricing</a>
          <Link href="/signup" className="btn-green font-semibold text-sm px-5 py-2.5 rounded-xl ml-2">
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-[#F9FAFB]" aria-label="Menu">
          <div className={`w-5 h-0.5 bg-[#111827] transition-all mb-1 ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-0.5 bg-[#111827] transition-all mb-1 ${open ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-[#111827] transition-all ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white px-5 py-4 flex flex-col gap-4">
          <a href="#features" onClick={() => setOpen(false)} className="text-sm font-medium text-[#4B5563] py-2">Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="text-sm font-medium text-[#4B5563] py-2">How It Works</a>
          <a href="#pricing" onClick={() => setOpen(false)} className="text-sm font-medium text-[#4B5563] py-2">Pricing</a>
          <Link href="/signup" className="btn-green text-center font-semibold text-sm px-5 py-3 rounded-xl">
            Get Started
          </Link>
        </div>
      )}
    </nav>
  )
}
