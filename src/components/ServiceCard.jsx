import { ChevronRight } from 'lucide-react'
import IconRenderer from './IconRenderer'
import { getCallUrl } from '../utils/config'
import playClickSound from '../utils/playClickSound'

export default function ServiceCard({ service, settings }) {
  function handlePriceClick() {
    playClickSound()
  }

  return (
    <article className="group flex h-full flex-col rounded-lg border border-slate-100 bg-white p-6 shadow-soft hover:-translate-y-1 hover:shadow-lift">
      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-brand-mint text-brand-blue ring-1 ring-brand-aqua/15 transition group-hover:bg-brand-aqua group-hover:text-white">
        <IconRenderer name={service.icon} className="h-7 w-7" />
      </div>
      <h3 className="mt-5 text-lg font-extrabold text-brand-navy">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.desc}</p>
      <a
        href={getCallUrl(settings)}
        onClick={handlePriceClick}
        className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-brand-aqua px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:-translate-y-0.5 hover:bg-brand-blue hover:shadow-soft"
      >
        Fiyat Al
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </article>
  )
}
