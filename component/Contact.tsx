'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { toast } from 'react-toastify'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [budget, setBudget] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    if (!name || !email || !message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, phone, budget }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Message sent successfully! We will contact you soon.');
        // Clear form
        setName('');
        setEmail('');
        setMessage('');
        setPhone('');
        setBudget('');
      } else {
        toast.error(data.error || 'Something went wrong');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 bg-[#0e0d0b]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Get In Touch</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-stone-100 mb-6 leading-tight">
              Begin Your <span className="italic text-[#c9a84c]">Journey</span>
            </h2>
            <p className="text-stone-400 leading-relaxed mb-12">
              Whether you're seeking your first luxury property or expanding a global portfolio,
              our advisors are ready to guide you every step of the way.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: 'Phone', value: '+234 7086613541' },
                { icon: Mail, label: 'Email', value: 'goshenspringsshelters@gmail.com' },
                { icon: MapPin, label: 'Office', value: 'Suite B4 Dominion Plaza Sector F Federal Housing Authority Lugbe Abuja' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-[#c9a84c]/40 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-[#c9a84c]" />
                    </div>
                    <div>
                      <div className="text-stone-500 text-xs tracking-widest uppercase mb-1">{item.label}</div>
                      <div className="text-stone-300 text-sm">{item.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Map accent */}
            <div className="mt-12 relative h-48 overflow-hidden">
              <iframe
                title="Office location"
                src="https://www.google.com/maps?q=Suite+B4,+Dominion+Plaza,+Sector+F,+FHA+Lugbe,+Abuja&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(0.8)' }}
                allowFullScreen
                loading="lazy"
              />
              <div className="absolute inset-0 border border-[#c9a84c]/20 pointer-events-none" />
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#1a1814] p-8 md:p-10">
              <div className="space-y-5">
                <h3 className="font-display text-2xl text-stone-100 font-light mb-6">
                  Schedule a Consultation
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-stone-500 text-xs tracking-widest uppercase block mb-2">
                      Full Name *
                    </label>
                    <input
                      type='text'
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#0e0d0b] border border-stone-700 focus:border-[#c9a84c] text-stone-200 text-sm px-4 py-3 outline-none transition-colors duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="text-stone-500 text-xs tracking-widest uppercase block mb-2">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full bg-[#0e0d0b] border border-stone-700 focus:border-[#c9a84c] text-stone-200 text-sm px-4 py-3 outline-none transition-colors duration-300"
                      placeholder="+1 (000) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-stone-500 text-xs tracking-widest uppercase block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-[#0e0d0b] border border-stone-700 focus:border-[#c9a84c] text-stone-200 text-sm px-4 py-3 outline-none transition-colors duration-300"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="text-stone-500 text-xs tracking-widest uppercase block mb-2">
                    Investment Budget
                  </label>
                  <select
                    name="budget"
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                    className="w-full bg-[#0e0d0b] border border-stone-700 focus:border-[#c9a84c] text-stone-400 text-sm px-4 py-3 outline-none transition-colors duration-300 appearance-none"
                  >
                    <option value="">Select a range</option>
                    <option>$1M – $5M</option>
                    <option>$5M – $15M</option>
                    <option>$15M – $30M</option>
                    <option>$30M+</option>
                  </select>
                </div>

                <div>
                  <label className="text-stone-500 text-xs tracking-widest uppercase block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    rows={4}
                    className="w-full bg-[#0e0d0b] border border-stone-700 focus:border-[#c9a84c] text-stone-200 text-sm px-4 py-3 outline-none transition-colors duration-300 resize-none"
                    placeholder="Tell us about your property requirements..."
                  />
                </div>

                <button
                  onClick={submit}
                  className="group w-full py-4 bg-[#c9a84c] text-black text-sm tracking-widest uppercase font-medium hover:bg-[#e8c97a] transition-all duration-300 flex items-center justify-center gap-3"
                >
                  Send Inquiry
                  <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-stone-600 text-xs text-center">
                  Your information is handled with absolute discretion.
                </p>
              </div>
          </div>
        </div>
      </div>
    </section>
  )
}