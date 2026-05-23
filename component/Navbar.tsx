'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

const navLinks = [
  { label: 'Properties', href: '#properties' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0e0d0b]/95 backdrop-blur-md border-b border-[#c9a84c]/20 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-display font-bold text-md tracking-widest text-[#c9a84c] flex gap-2 items-center">
          <Image 
          src={'/logo.jpg'}
          alt='GoshenSprings'
          width={50}
          height={50}
          className='rounded-full'
          />
          <span>GoshenSprings</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-body text-stone-300 hover:text-[#c9a84c] transition-colors duration-300 tracking-wider uppercase"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem' }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:block px-5 py-2 border border-[#c9a84c] text-[#c9a84c] text-xs tracking-widest uppercase hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
        >
          Book Consultation
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#c9a84c]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 bg-[#0e0d0b] border-t border-[#c9a84c]/20 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm text-stone-300 hover:text-[#c9a84c] transition-colors tracking-widest uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 px-5 py-2 border border-[#c9a84c] text-[#c9a84c] text-xs tracking-widest uppercase text-center hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
          >
            Book Consultation
          </a>
        </div>
      </div>
    </nav>
  )
}
