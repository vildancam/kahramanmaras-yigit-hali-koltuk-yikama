import { Mail, MapPin, Phone } from 'lucide-react'
import logo from '../assets/logo.png'
import services from '../data/services'
import { formatPhone, getCallUrl, getInstagramUrl } from '../utils/config'
import playClickSound from '../utils/playClickSound'
import { getSettings } from '../utils/storage'

const quickLinks = [
  ['Ana Sayfa', '#home'],
  ['Hakkımızda', '#about'],
  ['Hizmetlerimiz', '#services'],
  ['Galeri', '#gallery'],
  ['Neden Biz?', '#why'],
  ['İletişim', '#contact'],
]

export default function Footer() {
  const settings = getSettings()

  return (
    <footer className="bg-brand-navy text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Firma logosu" className="h-14 w-14 object-contain" />
            <div>
              <h2 className="text-base font-extrabold">{settings.firmName}</h2>
              <p className="text-sm text-cyan-100">Profesyonel temizlik hizmetleri</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-200">
            Kahramanmaraş genelinde halı, koltuk, oto iç temizlik, yorgan, baza, yatak ve stor perde
            yıkamada hijyen odaklı hizmet sunuyoruz.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-cyan-100">Hızlı Menü</h3>
          <ul className="mt-4 grid gap-3 text-sm text-slate-200">
            {quickLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={playClickSound} className="hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-cyan-100">Hizmetler</h3>
          <ul className="mt-4 grid gap-3 text-sm text-slate-200">
            {services.slice(0, 8).map((service) => (
              <li key={service.id}>{service.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-cyan-100">İletişim</h3>
          <ul className="mt-4 grid gap-4 text-sm text-slate-200">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-aqua" aria-hidden="true" />
              <a href={getCallUrl(settings)} onClick={playClickSound} className="hover:text-white">
                {formatPhone(settings.phone)}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-aqua" aria-hidden="true" />
              <span>{settings.address}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-aqua" aria-hidden="true" />
              <a
                href={getInstagramUrl(settings)}
                target="_blank"
                rel="noreferrer"
                onClick={playClickSound}
                className="hover:text-white"
              >
                {settings.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-300">
        © 2026 Kahramanmaraş Yiğit Halı ve Koltuk Yıkama. Tüm hakları saklıdır.
      </div>
    </footer>
  )
}
