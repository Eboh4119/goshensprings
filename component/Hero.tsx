'use client'

import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX / innerWidth - 0.5) * 20
      const y = (clientY / innerHeight - 0.5) * 20
      const bg = el.querySelector('.parallax-bg') as HTMLElement
      if (bg) {
        bg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      id="home"
    >
      {/* Background */}
      <div className="parallax-bg absolute inset-0 transition-transform duration-700 ease-out will-change-transform">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.05) 0%, transparent 50%),
              linear-gradient(135deg, #0e0d0b 0%, #1a1612 50%, #0e0d0b 100%)
            `,
          }}
        />
        {/* Geometric lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-[#c9a84c]/5 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full bg-[#c9a84c]/3 blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Label */}
          <div
            className="inline-flex items-center gap-3 mb-8 animate-fade-up opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-body">
              Luxury Real Estate
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-6xl md:text-8xl lg:text-9xl font-light leading-none mb-6 animate-fade-up opacity-0"
            style={{ animationDelay: '150ms', animationFillMode: 'forwards' }}
          >
            <span className="block text-stone-100">Find Your</span>
            <span className="block italic text-[#c9a84c]">Perfect</span>
            <span className="block text-stone-100">Residence</span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-stone-400 text-lg md:text-xl font-light max-w-xl mb-12 leading-relaxed animate-fade-up opacity-0"
            style={{
              animationDelay: '300ms',
              animationFillMode: 'forwards',
              fontFamily: 'var(--font-body)',
            }}
          >
            Curated exceptional properties in Abuja most coveted
            destinations — where architecture meets aspiration.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-up opacity-0"
            style={{ animationDelay: '450ms', animationFillMode: 'forwards' }}
          >
            <a
              href="#properties"
              className="group px-8 py-4 bg-[#c9a84c] text-black text-sm tracking-widest uppercase font-medium hover:bg-[#e8c97a] transition-all duration-300 flex items-center gap-3"
            >
              Explore Properties
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-stone-600 text-stone-300 text-sm tracking-widest uppercase hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
            >
              Speak to an Agent
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-12 animate-fade-up opacity-0"
            style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}
          >
            {[
              { num: '20+', label: 'Properties Sold' },
              { num: '8', label: 'Years of Excellence' },
              { num: '98%', label: 'Client Satisfaction' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl text-[#c9a84c] font-light">{stat.num}</div>
                <div className="text-stone-500 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#properties"
        className="absolute bottom-1 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-500 hover:text-[#c9a84c] transition-colors"
      >
        <span className="text-xs tracking-widest uppercase my-3">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>

      {/* Right side image accent */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-2/5">
        <div
          className="h-full w-full"
          style={{
            background: `
              linear-gradient(to left, transparent 0%, #0e0d0b 100%),
              url('https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&auto=format&fit=crop&q=80') center/cover no-repeat
            `,
          }}
        />
      </div>
    </section>
  )
}
