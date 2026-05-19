import { Plus, Trash2, Upload } from 'lucide-react'
import { useState } from 'react'
import fallbackImage from '../assets/images/banner.png'
import playClickSound from '../utils/playClickSound'
import { createId } from '../utils/storage'

const emptyForm = {
  title: '',
  category: 'Sonrası',
  image: '',
}

export default function GalleryManager({ gallery, onChange }) {
  const [form, setForm] = useState(emptyForm)

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleFile(event) {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => setForm((current) => ({ ...current, image: reader.result }))
    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()
    playClickSound()

    if (!form.title.trim()) return

    onChange([
      {
        id: createId('gallery'),
        title: form.title,
        category: form.category,
        image: form.image || fallbackImage,
      },
      ...gallery,
    ])
    setForm(emptyForm)
  }

  function handleDelete(id) {
    playClickSound()
    if (window.confirm('Bu galeri görseli silinsin mi?')) {
      onChange(gallery.filter((item) => item.id !== id))
    }
  }

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Galeri Yönetimi</h1>
        <p className="mt-2 text-sm text-slate-600">Görsel başlığı, kategori etiketi ve görsel ekleyin.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_180px_1fr_auto] lg:items-end">
          <div>
            <label htmlFor="gallery-title" className="mb-2 block text-sm font-bold text-brand-navy">
              Görsel başlığı
            </label>
            <input
              id="gallery-title"
              name="title"
              value={form.title}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
              placeholder="Örn. Koltuk temizliği sonrası"
            />
          </div>

          <div>
            <label htmlFor="gallery-category" className="mb-2 block text-sm font-bold text-brand-navy">
              Etiket
            </label>
            <select
              id="gallery-category"
              name="category"
              value={form.category}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
            >
              <option>Öncesi</option>
              <option>Sonrası</option>
              <option>Uygulama</option>
            </select>
          </div>

          <div>
            <label htmlFor="gallery-image" className="mb-2 block text-sm font-bold text-brand-navy">
              Görsel URL veya dosya
            </label>
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <input
                id="gallery-image"
                name="image"
                value={form.image}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                placeholder="https://..."
              />
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-brand-blue hover:bg-brand-mint">
                <Upload className="h-4 w-4" aria-hidden="true" />
                Dosya
                <input type="file" accept="image/*" onChange={handleFile} className="sr-only" />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-aqua px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-blue"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Ekle
          </button>
        </div>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {gallery.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-soft">
            <img src={item.image} alt={item.title} className="h-48 w-full object-cover" />
            <div className="p-4">
              <span className="rounded-full bg-brand-mint px-3 py-1 text-xs font-extrabold text-brand-blue">
                {item.category}
              </span>
              <h2 className="mt-3 font-extrabold text-brand-navy">{item.title}</h2>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-100 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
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
