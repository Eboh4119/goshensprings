import { Search, TrendingUp, Key, Shield, Globe, HeadphonesIcon } from 'lucide-react'

const services = [
  {
    icon: Search,
    title: 'Property Search',
    desc: 'Our experts curate a personalized selection of properties that match your exact specifications, lifestyle, and investment criteria.',
  },
  {
    icon: TrendingUp,
    title: 'Market Analysis',
    desc: 'In-depth market intelligence and investment analysis to ensure you make informed decisions backed by real data.',
  },
  {
    icon: Key,
    title: 'Acquisition Services',
    desc: 'End-to-end transaction management from offer to keys — legal, financial, and logistical coordination handled seamlessly.',
  },
  {
    icon: Shield,
    title: 'Asset Protection',
    desc: 'Structuring ownership through legal entities to protect your real estate assets and optimize your tax position.',
  },
  {
    icon: Globe,
    title: 'Global Network',
    desc: 'Access to off-market listings and exclusive opportunities through our network spanning 40+ countries worldwide.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Concierge Support',
    desc: 'White-glove service continues post-acquisition — property management, renovations, and ongoing advisory support.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-[#121110]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">What We Offer</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-light text-stone-100 mb-6">
            GoshenSprings <span className="italic text-[#c9a84c]">Services</span>
          </h2>
          <p className="text-stone-400 leading-relaxed">
            From initial search to post-purchase management, we provide a comprehensive
            suite of services tailored to the discerning investor and homeowner.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-800">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group bg-[#121110] p-8 hover:bg-[#1a1814] transition-all duration-500 cursor-default"
              >
                <div className="w-12 h-12 border border-stone-700 group-hover:border-[#c9a84c] flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon size={20} className="text-stone-500 group-hover:text-[#c9a84c] transition-colors duration-300" />
                </div>
                <h3 className="font-display text-xl text-stone-200 font-light mb-3 group-hover:text-[#c9a84c] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-[#c9a84c] text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn More</span>
                  <span>→</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
