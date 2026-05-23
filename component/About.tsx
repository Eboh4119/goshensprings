export default function About() {
  return (
    <section id="about" className="py-28 bg-[#0e0d0b] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left image collage */}
          <div className="relative h-[600px]">
            <div className="absolute top-0 left-0 w-3/4 h-3/4 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&auto=format&fit=crop&q=80"
                alt="Luxury interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 h-1/2 overflow-hidden border-4 border-[#0e0d0b]">
              <img
                src="https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=500&auto=format&fit=crop&q=80"
                alt="Team meeting"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Gold accent */}
            <div className="absolute bottom-16 left-0 w-24 h-1 bg-[#c9a84c]" />
            <div className="absolute bottom-0 left-0 w-1 h-24 bg-[#c9a84c]" />

            {/* Experience badge */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-4 bg-[#c9a84c] p-6 text-center">
              <div className="font-display text-5xl text-black font-light">8</div>
              <div className="text-black text-xs tracking-widest uppercase mt-1">Years of<br/>Excellence</div>
            </div>
          </div>

          {/* Right content */}
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Our Story</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-stone-100 mb-6 leading-tight">
              Redefining Luxury <span className="italic text-[#c9a84c]">Real Estate</span>
            </h2>
            <p className="text-stone-400 leading-relaxed mb-6">
              GoshenSprings has grown to been one of the leading ultra-premium real estate. Our philosophy is simple: every client
              deserves the same level of attention and discretion, regardless of budget.
            </p>
            <p className="text-stone-400 leading-relaxed mb-10">
              We don't chase volume — we pursue excellence. Each member of our team is
              handpicked for their expertise, integrity, and genuine passion for connecting
              people with spaces that inspire.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { label: 'Discretion', desc: 'Your privacy is our absolute priority' },
                { label: 'Integrity', desc: 'Transparent, honest counsel always' },
                { label: 'Expertise', desc: '8 years of market mastery' },
                { label: 'Access', desc: 'Off-market opportunities worldwide' },
              ].map((v) => (
                <div key={v.label} className="border-l-2 border-[#c9a84c] pl-4">
                  <div className="text-stone-200 text-sm font-medium tracking-wide">{v.label}</div>
                  <div className="text-stone-500 text-xs mt-1">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
