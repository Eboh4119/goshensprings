'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react'

const filters = ['All', 'Villa', 'Penthouse', 'Estate', 'Condo']

const properties = [
  {
    id: 1,
    title: 'Detached Duplex with BQ',
    location: 'Goshen Mega City, Phase 1 Kuje Before Philmoth University Abuja',
    price: ' ₦11,000,000',
    beds: 5,
    sqft: '500',
    type: 'Villa',
    tag: 'New Listing',
    image: '/bungalow.jpg',
  },
  {
    id: 2,
    title: 'Bungalow',
    location: 'Goshen Mega City, Phase 1 Kuje Before Philmoth University Abuja',
    price: ' ₦8,000,000',
    beds: 3,
    sqft: '300',
    type: 'Penthouse',
    tag: 'New Listing',
    image: '/house1.png',
  },
  {
    id: 3,
    title: 'Semi Detached Duplex',
    location: 'Goshen Mega City, Phase 1 Kuje Before Philmoth University Abuja',
    price: ' ₦6,000,000',
    beds: 4,
    sqft : 250,
    type: 'Estate',
    tag: 'New Listing',
    image: '4bed.png',
  },
  {
    id: 4,
    title: 'Terrace Duplex',
    location: 'Peace Court Lugbe, Behind Dunamis Glory Dome, Airport Road Abuja',
    price: ' ₦6,000,000',
    beds: 4,
    sqft: '250',
    type: 'Condo',
    tag: 'New Listing',
    image: '/house2.png',
  },
  {
    id: 5,
    title: 'Penthouse',
    location: 'Peace Court Lugbe, Behind Dunamis Glory Dome, Airport Road Abuja',
    price: ' ₦8,500,000',
    beds: 3,
    sqft: '350',
    type: 'Penthouse',
    tag: 'New Listing',
    image: '/house3.png',
  },
  {
    id: 6,
    title: 'Detached Duplex with BQ',
    location: 'Peace Court Lugbe, Behind Dunamis Glory Dome, Airport Road Abuja',
    price: ' ₦13,000,000',
    beds: 4,
    sqft: '450',
    type: 'Villa',
    tag: 'New Listing',
    image: '/bungalow.jpg',
  },
  {
    id: 7,
    title: 'Peace Court',
    location: 'Peace Court Lugbe, Behind Dunamis Glory Dome, Airport Road Abuja',
    price: ' ₦13,000,000',
    beds: 4,
    sqft: '450',
    type: 'Villa',
    tag: 'New Listing',
    image: '/house5.jpg',
  },
]

export default function Properties() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [liked, setLiked] = useState<number[]>([])

  const router = useRouter()

  const filtered =
    activeFilter === 'All'
      ? properties
      : properties.filter((p) => p.type === activeFilter)

  const toggleLike = (id: number) => {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  return (
    <section id="properties" className="py-28 bg-[#0e0d0b]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Our Portfolio</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-stone-100">
              Exceptional <span className="italic text-[#c9a84c]">Properties</span>
            </h2>
          </div>
          <p className="text-stone-400 max-w-sm leading-relaxed text-sm">
            Each property in our portfolio is hand-selected for its architectural merit,
            location prestige, and investment potential.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-12 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 text-xs tracking-widest uppercase transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-[#c9a84c] text-black'
                  : 'border border-stone-700 text-stone-400 hover:border-[#c9a84c] hover:text-[#c9a84c]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property, i) => (
            <div
              key={property.id}
              className="group relative bg-[#1a1814] overflow-hidden hover:shadow-2xl hover:shadow-[#c9a84c]/10 transition-all duration-500"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#1a1814] via-transparent to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#c9a84c] text-black text-xs tracking-wider uppercase font-medium">
                  {property.tag}
                </div>

                {/* Like button */}
                <button
                  onClick={() => toggleLike(property.id)}
                  className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-sm hover:bg-[#c9a84c]/20 transition-all duration-300"
                >
                  <Heart
                    size={16}
                    className={liked.includes(property.id) ? 'fill-[#c9a84c] text-[#c9a84c]' : 'text-white'}
                  />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display text-xl text-stone-100 font-light group-hover:text-[#c9a84c] transition-colors">
                    {property.title}
                  </h3>
                  <span className="font-display text-lg text-white font-semibold whitespace-nowrap ml-2">
                    {property.price}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-stone-500 text-xs mb-5">
                  <MapPin size={12} />
                  <span>{property.location}</span>
                </div>

                <div className="h-px bg-stone-800 mb-5" />

                <div className="flex items-center gap-6 text-stone-400 text-xs">
                  <div className="flex items-center gap-1.5">
                    <Bed size={14} />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Square size={14} />
                    <span>{property.sqft} sqm</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
