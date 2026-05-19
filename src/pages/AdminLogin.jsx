import { Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import logo from '../assets/logo.png'
import playClickSound from '../utils/playClickSound'
import { STORAGE_KEYS } from '../utils/storage'

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    playClickSound()

    if (email === 'admin@admin.com' && password === 'Admin.123') {
      window.localStorage.setItem(STORAGE_KEYS.adminAuth, 'true')
      onLogin?.()
      return
    }

    setError('E-posta veya şifre hatalı.')
  }

  return (
    <div className="min-h-screen bg-brand-navy px-4 py-10 text-white">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-5xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <img src={logo} alt="Firma logosu" className="h-24 w-24 rounded-lg bg-white object-contain p-2 shadow-lift" />
          <h1 className="mt-8 text-4xl font-black leading-tight">Kahramanmaraş Yiğit Yönetim Paneli</h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-cyan-100">
            Hizmetler, galeri görselleri, iletişim mesajları ve site ayarlarını tek ekrandan yönetin.
          </p>
        </div>

        <div className="rounded-lg bg-white p-6 text-slate-800 shadow-lift sm:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-brand-navy">Admin Girişi</h2>
            <p className="mt-2 text-sm text-slate-500">Varsayılan bilgilerle giriş yapabilirsiniz.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-bold text-brand-navy">
                E-posta
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-4 text-sm"
                  placeholder="admin@admin.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-bold text-brand-navy">
                Şifre
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-4 text-sm"
                  placeholder="Admin.123"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 rounded-lg bg-brand-aqua px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-blue"
            >
              Giriş Yap
            </button>

            {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{error}</p>}
          </form>
        </div>
      </div>
    </div>
  )
}
