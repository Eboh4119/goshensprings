'use client'

import { useEffect, useState } from 'react'
import AdminPage from '@/component/admin/AdminPage'

export default function ProtectedAdmin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // Check if already logged in
    const auth = localStorage.getItem('admin-auth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
    setChecking(false)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      localStorage.setItem('admin-auth', 'true')
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Incorrect password')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin-auth')
    setIsAuthenticated(false)
    setPassword('')
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0e0d0b] flex items-center justify-center text-stone-500">
        Loading...
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0e0d0b] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-[#111009] border border-[#2a2720] p-8">
          <h1 className="font-display text-2xl text-stone-100 text-center mb-1">
            Goshen <span className="italic text-[#c9a84c]">Admin</span>
          </h1>
          <p className="text-center text-stone-600 text-xs tracking-widest uppercase mb-8">
            Enter password to continue
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-[#0e0d0b] border border-[#2a2720] text-stone-300 text-sm px-4 py-3 outline-none focus:border-[#c9a84c] transition-colors"
                autoFocus
              />
            </div>

            {error && (
              <p className="text-red-400 text-xs text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#c9a84c] text-black text-xs uppercase tracking-widest py-3 font-semibold hover:bg-[#b8963e] transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Logout button */}
      <button
        onClick={handleLogout}
        className="fixed top-4 right-4 z-50 text-xs text-stone-500 hover:text-red-400 border border-[#2a2720] px-3 py-1.5 transition-colors"
      >
        Logout
      </button>

      <AdminPage />
    </div>
  )
}