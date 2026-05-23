import Image from "next/image"

const socials = [
  {icon : '/facebook.svg',
    link : 'https://www.tiktok.com/@goshensprings.she6?_r='
  },
  {
    icon : '/tiktok.svg',
    link : 'https://www.facebook.com/profile.php?id=61565357026776'
  }
]

export default function Footer() {
  return (
    <footer className="bg-[#080706] border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="font-display text-xl tracking-widest text-[#c9a84c] font-light mb-4">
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
            </div>
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              Abuja most trusted luxury real estate advisory.
            </p>
            <div className="flex gap-3">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target='_blank'
                  className="w-8 h-8 border border-stone-800 bg-blue-500 flex items-center justify-center text-stone-500 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
                >
                  <Image
                  src={social.icon}
                  alt="socials"
                  width={30}
                  height={30}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div>
            <h4 className="text-stone-200 text-xs tracking-widest uppercase mb-5">Properties</h4>
            <ul className="space-y-3">
              {['Villas', 'Penthouses', 'Estates', 'Condos', 'New Developments', 'Off-Market'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-stone-500 text-sm hover:text-[#c9a84c] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-stone-200 text-xs tracking-widest uppercase mb-5">Locations</h4>
            <ul className="space-y-3">
              {['Abuja', 'Other Locations Loading'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-stone-500 text-sm hover:text-[#c9a84c] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-stone-200 text-xs tracking-widest uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Team', 'Careers', 'Press', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-stone-500 text-sm hover:text-[#c9a84c] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-600 text-xs">
            © {new Date().getFullYear()} GoshenSprings Group. All rights reserved.
          </p>
          <p className="text-stone-700 text-xs">
            Licensed Real Estate Broker · Equal Housing Opportunity
          </p>
        </div>
      </div>
    </footer>
  )
}
