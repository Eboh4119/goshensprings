'use client'

import { useEffect, useState } from 'react'
import { Property } from '@/types/property'
import PropertyForm from '@/component/admin/PropertyForm'
import { Bed, Square, MapPin, Pencil, Trash2, Plus, LayoutDashboard, Building2, Heart, Image, Star, Settings, BarChart2 } from 'lucide-react'

const STATUS_STYLES: Record<string, string> = {
  'New Listing': 'bg-emerald-950/60 text-emerald-500 border border-emerald-900/50',
  'Pending':     'bg-amber-950/60  text-amber-500  border border-amber-900/50',
  'Sold':        'bg-red-950/60    text-red-500    border border-red-900/50',
}

const TYPE_FILTERS = ['All', 'Villa', 'Penthouse', 'Estate', 'Condo']

export default function AdminPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Property | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const fetchProperties = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/properties', { cache: 'no-store' })
      const data = await res.json()
      setProperties(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProperties()
  }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Remove this property? This cannot be undone.')) return
    await fetch('/api/properties', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    fetchProperties()
  }

  const handleEdit = (property: Property) => {
    setEditing(property)
    setShowForm(true)
  }

  const handleAdd = () => {
    setEditing(null)
    setShowForm(true)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditing(null)
  }

  const filtered =
    filter === 'All' ? properties : properties.filter((p) => p.type === filter)

  // stats
  const totalValue = properties.reduce((sum, p) => {
    const num = parseInt(p.price.replace(/[^0-9]/g, ''))
    return sum + (isNaN(num) ? 0 : num)
  }, 0)
  const soldCount = properties.filter((p) => p.status === 'Sold').length
  const pendingCount = properties.filter((p) => p.status === 'Pending').length

  return (
    <div className="flex h-screen bg-[#0e0d0b] text-stone-300 overflow-hidden">

      {/* Sidebar */}
      <aside className="w-52 bg-[#111009] border-r border-[#2a2720] flex flex-col flex-shrink-0">
        <div className="px-5 py-5 border-b border-[#2a2720]">
          <p className="font-display text-xl text-[#c9a84c] tracking-wide">Goshen</p>
          <p className="text-[9px] text-stone-600 tracking-[0.3em] uppercase mt-0.5">Admin Portal</p>
        </div>

        <nav className="flex-1 py-4">
          <NavSection label="Main" />
          <NavItem icon={<LayoutDashboard size={15} />} label="Dashboard" active />
          <NavItem icon={<Building2 size={15} />} label="Properties" />
          <NavItem icon={<Heart size={15} />} label="Enquiries" />
          <NavSection label="Content" />
          <NavItem icon={<Image size={15} />} label="Media" />
          <NavItem icon={<Star size={15} />} label="Testimonials" />
          <NavSection label="System" />
          <NavItem icon={<Settings size={15} />} label="Settings" />
          <NavItem icon={<BarChart2 size={15} />} label="Analytics" />
        </nav>

        <div className="px-4 py-4 border-t border-[#2a2720]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#c9a84c] flex items-center justify-center text-[10px] font-bold text-black">
              AD
            </div>
            <span className="text-xs text-stone-500">Admin</span>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <header className="bg-[#111009] border-b border-[#2a2720] px-6 py-3.5 flex items-center justify-between flex-shrink-0">
          <h1 className="font-display text-2xl text-stone-100 font-light">
            Property <span className="italic text-[#c9a84c]">Listings</span>
          </h1>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-[#c9a84c] text-black text-xs uppercase tracking-widest px-4 py-2 font-semibold hover:bg-[#b8963e] transition-colors"
          >
            <Plus size={14} />
            Add Property
          </button>
        </header>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 mb-8">
            <StatCard label="Total Listings" value={properties.length.toString()} sub="Active properties" />
            <StatCard label="Portfolio Value" value={`₦${(totalValue / 1_000_000).toFixed(1)}M`} sub="Combined price" />
            <StatCard label="Pending" value={pendingCount.toString()} sub="Awaiting sale" />
            <StatCard label="Sold" value={soldCount.toString()} sub="Year to date" />
          </div>

          {/* Filter + table header */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] text-stone-600 tracking-[0.3em] uppercase">
              All Properties
            </p>
            <div className="flex gap-2">
              {TYPE_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 text-[10px] tracking-widest uppercase transition-all ${
                    filter === f
                      ? 'bg-[#c9a84c] text-black'
                      : 'border border-[#2a2720] text-stone-500 hover:border-[#c9a84c] hover:text-[#c9a84c]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="text-center py-20 text-stone-600 text-sm">Loading properties…</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-stone-600 text-sm">No properties found.</div>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-[#2a2720]">
                  {['Property', 'Type', 'Price', 'Beds / Size', 'Status', 'Actions'].map((h) => (
                    <th
                      key={h}
                      className="text-left text-[10px] text-stone-600 tracking-[0.2em] uppercase font-normal px-3 pb-3"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-[#1e1c18] hover:bg-[#1a1814] transition-colors group">
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-9 bg-[#2a2720] flex-shrink-0 overflow-hidden">
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none'
                            }}
                          />
                        </div>
                        <div>
                          <p className="text-stone-200 text-sm font-medium leading-tight">{p.title}</p>
                          <p className="text-[11px] text-stone-600 mt-0.5 flex items-center gap-1">
                            <MapPin size={10} />
                            {p.location.split(',').slice(0, 2).join(',')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 text-stone-500 text-sm">{p.type}</td>
                    <td className="px-3 py-4">
                      <span className="font-display text-[#c9a84c] text-base">{p.price}</span>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3 text-stone-500 text-xs">
                        <span className="flex items-center gap-1"><Bed size={12} />{p.beds}</span>
                        <span className="flex items-center gap-1"><Square size={12} />{p.sqft} sqm</span>
                      </div>
                    </td>
                    <td className="px-3 py-4">
                      <span className={`text-[10px] px-2 py-0.5 tracking-wider uppercase ${STATUS_STYLES[p.status] ?? STATUS_STYLES['New Listing']}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(p)}
                          className="flex items-center gap-1 border border-[#2a2720] text-stone-500 hover:border-[#c9a84c] hover:text-[#c9a84c] px-2.5 py-1.5 text-xs transition-all"
                        >
                          <Pencil size={11} /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="flex items-center gap-1 border border-[#2a2720] text-stone-500 hover:border-red-800 hover:text-red-500 px-2.5 py-1.5 text-xs transition-all"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Slide-in form panel */}
      {showForm && (
        <PropertyForm
          editing={editing}
          onClose={handleFormClose}
          onSaved={fetchProperties}
        />
      )}
    </div>
  )
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="bg-[#1a1814] border border-[#2a2720] px-4 py-4">
      <p className="text-[10px] text-stone-600 tracking-[0.2em] uppercase mb-2">{label}</p>
      <p className="font-display text-2xl text-[#c9a84c]">{value}</p>
      <p className="text-[10px] text-stone-700 mt-1">{sub}</p>
    </div>
  )
}

function NavSection({ label }: { label: string }) {
  return (
    <p className="text-[9px] text-stone-700 tracking-[0.3em] uppercase px-5 pt-5 pb-1">{label}</p>
  )
}

function NavItem({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-2.5 px-5 py-2.5 cursor-pointer transition-all text-xs ${
        active
          ? 'text-[#c9a84c] bg-[#1a1814] border-l-2 border-[#c9a84c]'
          : 'text-stone-600 hover:text-[#c9a84c] hover:bg-[#1a1814]'
      }`}
    >
      {icon}
      <span>{label}</span>
    </div>
  )
}
