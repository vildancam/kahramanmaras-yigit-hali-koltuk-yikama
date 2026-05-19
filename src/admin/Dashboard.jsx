import { CheckCircle2, ImagePlus, LayoutDashboard, MessageSquareText } from 'lucide-react'

export default function Dashboard({ services, gallery, messages }) {
  const cards = [
    {
      label: 'Toplam hizmet sayısı',
      value: services.length,
      Icon: LayoutDashboard,
      tone: 'bg-cyan-50 text-brand-blue',
    },
    {
      label: 'Galeri görsel sayısı',
      value: gallery.length,
      Icon: ImagePlus,
      tone: 'bg-sky-50 text-sky-700',
    },
    {
      label: 'Gelen mesaj sayısı',
      value: messages.length,
      Icon: MessageSquareText,
      tone: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Site durumu',
      value: 'Aktif',
      Icon: CheckCircle2,
      tone: 'bg-teal-50 text-teal-700',
    },
  ]

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">
          Site içerikleri, galeri ve iletişim mesajları için hızlı özet.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, Icon, tone }) => (
          <article key={label} className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${tone}`}>
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <strong className="mt-5 block text-3xl font-black text-brand-navy">{value}</strong>
            <span className="mt-1 block text-sm font-semibold text-slate-500">{label}</span>
          </article>
        ))}
      </div>

      <div className="rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
        <h2 className="text-lg font-extrabold text-brand-navy">Site durumu</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Public site, admin paneldeki hizmet, galeri, mesaj ve site ayarları verilerini localStorage üzerinden okur.
          Formdan gelen yeni mesajlar bu panelde listelenir.
        </p>
      </div>
    </div>
  )
}
