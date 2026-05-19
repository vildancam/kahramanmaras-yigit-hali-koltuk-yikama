import { Menu, Phone, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import { getWhatsAppUrl } from '../utils/config'
import playClickSound from '../utils/playClickSound'
import { getSettings } from '../utils/storage'

const navItems = [
  { label: 'Ana Sayfa', target: 'home' },
  { label: 'Hakkımızda', target: 'about' },
  { label: 'Hizmetlerimiz', target: 'services' },
  { label: 'Galeri', target: 'gallery' },
  { label: 'Neden Biz?', target: 'why' },
  { label: 'İletişim', target: 'contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const settings = useMemo(() => getSettings(), [])
  const navigate = useNavigate()
  const location = useLocation()

  function scrollTo(target) {
    const runScroll = () => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
    playClickSound()
    setOpen(false)

    if (location.pathname !== '/') {
      navigate('/')
      window.setTimeout(runScroll, 90)
      return
    }

    runScroll()
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="container-shell flex min-h-[76px] items-center justify-between gap-4">
        <Link
          to="/"
          onClick={playClickSound}
          className="flex min-w-0 items-center gap-3"
          aria-label="Ana sayfaya git"
        >
          <img src={logo} alt="Kahramanmaraş Yiğit Halı ve Koltuk Yıkama logosu" className="h-12 w-12 shrink-0 object-contain" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-extrabold leading-5 text-brand-navy sm:text-base">
              Kahramanmaraş Yiğit
            </span>
            <span className="block truncate text-xs font-semibold text-brand-blue">
              Halı ve Koltuk Yıkama
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana menü">
          {navItems.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => scrollTo(item.target)}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-brand-mint hover:text-brand-navy"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={getWhatsAppUrl(settings)}
            target="_blank"
            rel="noreferrer"
            onClick={playClickSound}
            className="inline-flex items-center gap-2 rounded-full bg-brand-aqua px-5 py-3 text-sm font-bold text-white shadow-soft hover:-translate-y-0.5 hover:bg-brand-blue"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            WhatsApp ile İletişim
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickSound()
            setOpen((value) => !value)
          }}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy shadow-sm lg:hidden"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="container-shell grid gap-2 py-4" aria-label="Mobil menü">
            {navItems.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollTo(item.target)}
                className="rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-brand-mint"
              >
                {item.label}
              </button>
            ))}
            <a
              href={getWhatsAppUrl(settings)}
              target="_blank"
              rel="noreferrer"
              onClick={playClickSound}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-aqua px-4 py-3 text-sm font-bold text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              WhatsApp ile İletişim
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
