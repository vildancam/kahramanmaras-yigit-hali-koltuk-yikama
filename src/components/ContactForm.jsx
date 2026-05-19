import { Send } from 'lucide-react'
import { useState } from 'react'
import playClickSound from '../utils/playClickSound'
import { createId, getMessages, saveMessages } from '../utils/storage'

const initialForm = {
  name: '',
  phone: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setErrors((current) => ({ ...current, [event.target.name]: '' }))
  }

  function validate() {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Ad Soyad alanı zorunludur.'
    if (!form.phone.trim()) nextErrors.phone = 'Telefon alanı zorunludur.'
    if (!form.message.trim()) nextErrors.message = 'Mesaj alanı zorunludur.'
    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    playClickSound()

    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setSent(false)
      return
    }

    const message = {
      id: createId('message'),
      ...form,
      createdAt: new Date().toISOString(),
    }

    saveMessages([message, ...getMessages()])
    setForm(initialForm)
    setErrors({})
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-bold text-brand-navy">
          Ad Soyad
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none placeholder:text-slate-400"
          placeholder="Adınız ve soyadınız"
          autoComplete="name"
        />
        {errors.name && <p className="mt-2 text-sm font-semibold text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-bold text-brand-navy">
          Telefon
        </label>
        <input
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none placeholder:text-slate-400"
          placeholder="05xx xxx xx xx"
          autoComplete="tel"
          inputMode="tel"
        />
        {errors.phone && <p className="mt-2 text-sm font-semibold text-red-600">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-bold text-brand-navy">
          Mesaj
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none placeholder:text-slate-400"
          placeholder="Almak istediğiniz hizmeti ve adres bölgenizi yazabilirsiniz."
        />
        {errors.message && <p className="mt-2 text-sm font-semibold text-red-600">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-aqua px-5 py-3 text-sm font-extrabold text-white shadow-soft hover:-translate-y-0.5 hover:bg-brand-blue"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Gönder
      </button>

      {sent && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          Mesajınız başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.
        </p>
      )}
    </form>
  )
}
