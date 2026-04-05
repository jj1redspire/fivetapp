'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Logo from '@/components/Logo'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    })

    if (authError) {
      setError('Invalid email or password.')
      setLoading(false)
      return
    }

    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex flex-col">
      <div className="p-5 md:p-8"><Logo size="md" /></div>
      <div className="flex-1 flex items-center justify-center px-5 pb-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-bold text-[#111827] mb-2">Welcome back</h1>
            <p className="text-[#4B5563] text-sm">Sign in to your FiveTapp dashboard</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4B5563] uppercase tracking-widest mb-1.5">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4B5563] uppercase tracking-widest mb-1.5">Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  className="w-full border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-all"
                />
              </div>
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="btn-green w-full font-bold py-3.5 rounded-xl text-sm disabled:opacity-60"
              >
                {loading ? 'Signing in…' : 'Sign In →'}
              </button>
            </form>
            <p className="text-center text-xs text-[#9CA3AF] mt-4">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-[#10B981] hover:text-[#059669] font-medium">Start free trial</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
