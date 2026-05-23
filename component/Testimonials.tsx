'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Alexandra Whitmore',
    role: 'Tech Entrepreneur, San Francisco',
    quote:
      "Maison didn't just find us a house — they found us a home. The process was effortless, discreet, and the team's knowledge of the Malibu market was unparalleled. We closed on our dream villa in under three weeks.",
    property: 'Villa Serena, Malibu',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9e77d0a?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    name: 'James Harrington III',
    role: 'Investment Banker, New York',
    quote:
      "I've worked with luxury brokers on four continents. Maison is in a different league entirely. Their access to off-market properties and seamless transaction management saved me both time and significant capital.",
    property: 'Sky Penthouse, Manhattan',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    name: 'Isabelle Chen',
    role: 'Art Collector & Philanthropist',
    quote:
      "The Château de Lumière acquisition was complex — cross-border, multiple stakeholders, historic preservation considerations. Maison handled every detail flawlessly. I couldn't imagine working with anyone else.",
    property: 'Château de Lumière, Provence',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((a) => (a + 1) % testimonials.length)

  const t = testimonials[active]

  return (
    <section id="testimonials" className="py-28 bg-[#0a0908] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-3 mb-4 justify-center">
          <div className="h-px w-8 bg-[#c9a84c]" />
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Client Stories</span>
          <div className="h-px w-8 bg-[#c9a84c]" />
        </div>
        <h2 className="font-display text-5xl md:text-6xl font-light text-stone-100 mb-16">
          Voices of <span className="italic text-[#c9a84c]">Trust</span>
        </h2>

        {/* Testimonial card */}
        <div className="relative">
          <Quote
            size={64}
            className="text-[#c9a84c]/20 mx-auto mb-8"
          />

          <blockquote
            key={t.id}
            className="font-display text-xl md:text-2xl text-stone-300 font-light leading-relaxed mb-10 italic max-w-3xl mx-auto"
          >
            "{t.quote}"
          </blockquote>

          <div className="flex flex-col items-center gap-3">
            <img
              src={t.avatar}
              alt={t.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-[#c9a84c]/50"
            />
            <div>
              <div className="text-stone-200 font-medium tracking-wide">{t.name}</div>
              <div className="text-stone-500 text-sm">{t.role}</div>
              <div className="text-[#c9a84c] text-xs tracking-widest uppercase mt-1">{t.property}</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={prev}
            className="w-10 h-10 border border-stone-700 flex items-center justify-center text-stone-400 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 ${
                  i === active ? 'w-8 h-1 bg-[#c9a84c]' : 'w-2 h-1 bg-stone-600 hover:bg-stone-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 border border-stone-700 flex items-center justify-center text-stone-400 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
