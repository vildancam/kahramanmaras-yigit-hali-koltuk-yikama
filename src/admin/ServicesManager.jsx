import { Pencil, Plus, Save, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { serviceIconOptions } from '../data/services'
import IconRenderer from '../components/IconRenderer'
import playClickSound from '../utils/playClickSound'
import { createId } from '../utils/storage'

const emptyForm = {
  title: '',
  desc: '',
  icon: 'WashingMachine',
}

export default function ServicesManager({ services, onChange }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function resetForm() {
    setEditingId(null)
    setForm(emptyForm)
  }

  function handleSubmit(event) {
    event.preventDefault()
    playClickSound()

    if (!form.title.trim() || !form.desc.trim()) return

    if (editingId) {
      onChange(services.map((service) => (service.id === editingId ? { ...service, ...form } : service)))
    } else {
      onChange([{ id: createId('service'), ...form }, ...services])
    }

    resetForm()
  }

  function handleEdit(service) {
    playClickSound()
    setEditingId(service.id)
    setForm({ title: service.title, desc: service.desc, icon: service.icon || 'Sparkles' })
  }

  function handleDelete(id) {
    playClickSound()
    if (window.confirm('Bu hizmet silinsin mi?')) {
      onChange(services.filter((service) => service.id !== id))
      if (editingId === id) resetForm()
    }
  }

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Hizmet Yönetimi</h1>
        <p className="mt-2 text-sm text-slate-600">Hizmet kartlarını ekleyin, düzenleyin veya silin.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr_220px_auto] lg:items-end">
          <div>
            <label htmlFor="service-title" className="mb-2 block text-sm font-bold text-brand-navy">
              Başlık
            </label>
            <input
              id="service-title"
              name="title"
              value={form.title}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
              placeholder="Hizmet başlığı"
            />
          </div>

          <div>
            <label htmlFor="service-desc" className="mb-2 block text-sm font-bold text-brand-navy">
              Açıklama
            </label>
            <input
              id="service-desc"
              name="desc"
              value={form.desc}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
              placeholder="Kısa açıklama"
            />
          </div>

          <div>
            <label htmlFor="service-icon" className="mb-2 block text-sm font-bold text-brand-navy">
              İkon
            </label>
            <select
              id="service-icon"
              name="icon"
              value={form.icon}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
            >
              {serviceIconOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-aqua px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-blue"
          >
            {editingId ? <Save className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
            {editingId ? 'Kaydet' : 'Ekle'}
          </button>
        </div>
      </form>

      <div className="grid gap-4 lg:grid-cols-2">
        {services.map((service) => (
          <article key={service.id} className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-mint text-brand-blue">
                <IconRenderer name={service.icon} className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-extrabold text-brand-navy">{service.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.desc}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleEdit(service)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold text-brand-blue hover:bg-brand-mint"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                Düzenle
              </button>
              <button
                type="button"
                onClick={() => handleDelete(service.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Sil
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
