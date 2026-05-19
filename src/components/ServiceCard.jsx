import { ChevronRight } from 'lucide-react'
import IconRenderer from './IconRenderer'
import playClickSound from '../utils/playClickSound'

export default function ServiceCard({ service }) {
  function handleDetailClick() {
    playClickSound()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <article className="group flex h-full flex-col rounded-lg border border-slate-100 bg-white p-6 shadow-soft hover:-translate-y-1 hover:shadow-lift">
      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-brand-mint text-brand-blue ring-1 ring-brand-aqua/15 transition group-hover:bg-brand-aqua group-hover:text-white">
        <IconRenderer name={service.icon} className="h-7 w-7" />
      </div>
      <h3 className="mt-5 text-lg font-extrabold text-brand-navy">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.desc}</p>
      <button
        type="button"
        onClick={handleDetailClick}
        className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-brand-aqua/25 px-4 py-2 text-sm font-bold text-brand-blue hover:border-brand-aqua hover:bg-brand-mint"
      >
        Detaylı Bilgi
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  )
}
