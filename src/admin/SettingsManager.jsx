import { Save } from 'lucide-react'
import { useEffect, useState } from 'react'
import playClickSound from '../utils/playClickSound'

const fields = [
  { name: 'firmName', label: 'Firma adı', type: 'text' },
  { name: 'phone', label: 'Telefon', type: 'text' },
  { name: 'whatsapp', label: 'WhatsApp numarası', type: 'text' },
  { name: 'instagram', label: 'Instagram', type: 'text' },
  { name: 'address', label: 'Adres', type: 'text' },
  { name: 'heroTitle', label: 'Ana sayfa başlığı', type: 'text' },
  { name: 'heroDescription', label: 'Ana sayfa açıklaması', type: 'textarea' },
  { name: 'aboutText', label: 'Hakkımızda metni', type: 'textarea' },
]

export default function SettingsManager({ settings, onChange }) {
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setForm(settings)
  }, [settings])

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSaved(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    playClickSound()
    onChange(form)
    setSaved(true)
  }

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Site Ayarları</h1>
        <p className="mt-2 text-sm text-slate-600">
          Firma bilgileri, iletişim alanları ve ana sayfa metinleri buradan düzenlenir.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
        <div className="grid gap-5 lg:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name} className={field.type === 'textarea' ? 'lg:col-span-2' : ''}>
              <label htmlFor={field.name} className="mb-2 block text-sm font-bold text-brand-navy">
                {field.label}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  value={form[field.name] || ''}
                  onChange={updateField}
                  rows={field.name === 'aboutText' ? 5 : 3}
                  className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm"
                />
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  value={form[field.name] || ''}
                  onChange={updateField}
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-aqua px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-blue"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Ayarları Kaydet
          </button>
          {saved && <span className="text-sm font-bold text-emerald-700">Ayarlar kaydedildi.</span>}
        </div>
      </form>
    </div>
  )
}
