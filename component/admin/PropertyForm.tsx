'use client'

import { useState, useEffect } from 'react'
import { Property, PropertyFormData } from '@/types/property'

interface Props {
  editing: Property | null
  onClose: () => void
  onSaved: () => void
}

const empty: PropertyFormData = {
  title: '',
  location: '',
  price: '',
  beds: 1,
  sqft: '',
  type: 'Villa',
  tag: 'New Listing',
  status: 'New Listing',
  image: '',
}

export default function PropertyForm({ editing, onClose, onSaved }: Props) {
  const [form, setForm] = useState<PropertyFormData>(empty)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // populate form when editing an existing property
  useEffect(() => {
    if (editing) {
      const { id, ...rest } = editing
      setForm(rest)
    } else {
      setForm(empty)
    }
  }, [editing])

  const set = (field: keyof PropertyFormData, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    if (!form.title || !form.location || !form.price) {
      setError('Title, location and price are required.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const method = editing ? 'PUT' : 'POST'
      const body = editing ? { ...form, id: editing.id } : form

      const res = await fetch('/api/properties', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error('Request failed')

      onSaved()
      onClose()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-72 bg-[#111009] border-l border-[#2a2720] flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#2a2720] flex items-center justify-between">
        <h2 className="font-display text-lg text-stone-100 font-light">
          {editing ? 'Edit' : 'Add'}{' '}
          <span className="italic text-[#c9a84c]">Property</span>
        </h2>
        <button onClick={onClose} className="text-stone-500 hover:text-stone-300 transition-colors">
          ✕
        </button>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {error && (
          <p className="text-xs text-red-400 bg-red-950/40 border border-red-900/40 px-3 py-2">
            {error}
          </p>
        )}

        <Field label="Property Title">
          <input
            type="text"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="e.g. Detached Duplex with BQ"
            className={inputCls}
          />
        </Field>

        <Field label="Location">
          <input
            type="text"
            value={form.location}
            onChange={(e) => set('location', e.target.value)}
            placeholder="Estate, City, State"
            className={inputCls}
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Price (₦)">
            <input
              type="text"
              value={form.price}
              onChange={(e) => set('price', e.target.value)}
              placeholder="11,000,000"
              className={inputCls}
            />
          </Field>
          <Field label="Type">
            <select
              value={form.type}
              onChange={(e) => set('type', e.target.value)}
              className={inputCls}
            >
              <option>Villa</option>
              <option>Penthouse</option>
              <option>Estate</option>
              <option>Condo</option>
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Bedrooms">
            <input
              type="number"
              value={form.beds}
              onChange={(e) => set('beds', parseInt(e.target.value))}
              min={1}
              className={inputCls}
            />
          </Field>
          <Field label="Size (sqm)">
            <input
              type="text"
              value={form.sqft}
              onChange={(e) => set('sqft', e.target.value)}
              placeholder="300"
              className={inputCls}
            />
          </Field>
        </div>

        <Field label="Status">
          <select
            value={form.status}
            onChange={(e) => set('status', e.target.value)}
            className={inputCls}
          >
            <option>New Listing</option>
            <option>Pending</option>
            <option>Sold</option>
          </select>
        </Field>

        {/* ========== IMAGE UPLOAD (UPDATED) ========== */}
<Field label="Property Image">
  <input
    type="file"
    accept="image/*"
    onChange={async (e) => {
      const file = e.target.files?.[0]
      if (!file) return

      setLoading(true)
      setError('')

      try {
        const formData = new FormData()
        formData.append('file', file)

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        const data = await res.json()

        if (!res.ok) throw new Error(data.error || 'Upload failed')

        // Save the public URL from Supabase
        set('image', data.url)
      } catch (err) {
        setError('Image upload failed. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }}
    className={`${inputCls} file:mr-3 file:py-1 file:px-3 file:rounded-sm file:border-0 file:text-xs file:bg-[#c9a84c] file:text-black file:cursor-pointer hover:file:bg-[#b8963e]`}
  />

  {form.image && (
    <div className="mt-2">
      <img
        src={form.image}
        alt="Preview"
        className="w-full h-24 object-cover border border-[#2a2720]"
      />
      <p className="text-[10px] text-stone-500 mt-1 truncate">{form.image}</p>
    </div>
  )}
</Field>
{/* ============================================ */}
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[#2a2720] flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 border border-[#2a2720] text-stone-500 hover:text-stone-300 hover:border-stone-600 text-xs uppercase tracking-widest py-2.5 transition-all"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-[#c9a84c] text-black text-xs uppercase tracking-widest py-2.5 font-semibold hover:bg-[#b8963e] transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : editing ? 'Update' : 'Publish'}
        </button>
      </div>
    </div>
  )
}

const inputCls =
  'w-full bg-[#0e0d0b] border border-[#2a2720] text-stone-300 text-xs px-3 py-2 outline-none focus:border-[#c9a84c] transition-colors'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[10px] text-stone-600 tracking-[0.2em] uppercase mb-1.5">
        {label}
      </label>
      {children}
    </div>
  )
}