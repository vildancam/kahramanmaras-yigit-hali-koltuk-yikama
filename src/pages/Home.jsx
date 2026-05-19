import {
  BadgeCheck,
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  Droplets,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Timer,
  Truck,
  Users,
  Wallet,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import banner from '../assets/images/banner.png'
import ContactForm from '../components/ContactForm'
import Gallery from '../components/Gallery'
import Reveal from '../components/Reveal'
import ServiceCard from '../components/ServiceCard'
import { formatPhone, getWhatsAppUrl } from '../utils/config'
import playClickSound from '../utils/playClickSound'
import { getGallery, getServices, getSettings } from '../utils/storage'

const whyItems = [
  { title: 'Profesyonel Ekip', text: 'Deneyimli ekip ve doğru uygulama adımları.', Icon: Users },
  { title: 'Hijyenik Temizlik', text: 'Sağlıklı yaşam alanları için özenli temizlik.', Icon: ShieldCheck },
  { title: 'Zamanında Teslimat', text: 'Planlı çalışma ve güvenilir teslim süreci.', Icon: Clock },
  { title: 'Uygun Fiyat', text: 'Kaliteli hizmeti ulaşılabilir fiyatlarla sunarız.', Icon: Wallet },
  { title: 'Kaliteli Ekipman', text: 'Profesyonel makineler ve uygun ürün seçimi.', Icon: Sparkles },
  { title: 'Müşteri Memnuniyeti', text: 'Her işte kalıcı memnuniyet hedeflenir.', Icon: HeartHandshake },
  { title: 'Yerinde ve Güvenilir Hizmet', text: 'İhtiyaca göre yerinde çözüm ve takip.', Icon: Truck },
  { title: 'Kahramanmaraş’ta Yerel Hizmet', text: 'Bölgeyi bilen hızlı ve erişilebilir ekip.', Icon: Building2 },
]

const heroHighlights = [
  ['Halı & Koltuk', 'Derinlemesine temizlik'],
  ['Oto İç Temizlik', 'Detaylı araç hijyeni'],
  ['Stor & Yorgan', 'Güvenli yıkama süreci'],
]

export default function Home() {
  const [siteData, setSiteData] = useState(() => ({
    settings: getSettings(),
    services: getServices(),
    gallery: getGallery(),
  }))

  useEffect(() => {
    function refreshData() {
      setSiteData({
        settings: getSettings(),
        services: getServices(),
        gallery: getGallery(),
      })
    }

    window.addEventListener('storage', refreshData)
    window.addEventListener('yk-data-change', refreshData)
    return () => {
      window.removeEventListener('storage', refreshData)
      window.removeEventListener('yk-data-change', refreshData)
    }
  }, [])

  useEffect(() => {
    document.title = siteData.settings.firmName
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', siteData.settings.heroDescription)
  }, [siteData.settings])

  const { settings, services, gallery } = siteData

  function scrollToServices() {
    playClickSound()
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <section id="home" className="relative isolate overflow-hidden bg-brand-navy text-white">
        <img
          src={banner}
          alt="Profesyonel halı ve koltuk yıkama görseli"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,48,74,0.92),rgba(8,48,74,0.72)_42%,rgba(8,48,74,0.38))]" />
        <div className="relative z-10 container-shell grid min-h-[640px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-cyan-50 backdrop-blur">
              <Droplets className="h-4 w-4" aria-hidden="true" />
              Kahramanmaraş’ta profesyonel temizlik
            </div>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {settings.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-cyan-50 sm:text-lg">
              {settings.heroDescription}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-4 text-sm font-extrabold text-brand-navy shadow-soft hover:-translate-y-0.5"
              >
                Hizmetlerimizi İnceleyin
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppUrl(settings)}
                target="_blank"
                rel="noreferrer"
                onClick={playClickSound}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-4 text-sm font-extrabold text-white shadow-soft hover:-translate-y-0.5 hover:bg-emerald-600"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                WhatsApp’tan Ulaşın
              </a>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {heroHighlights.map(([title, text]) => (
                <div key={title} className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur">
                  <strong className="block text-sm">{title}</strong>
                  <span className="mt-1 block text-xs text-cyan-50">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="glass-panel rounded-lg p-5 shadow-lift">
              <img src={logo} alt="Firma logosu" className="mx-auto h-28 w-28 object-contain" />
              <div className="mt-5 grid gap-3">
                {['Güvenilir ekip', 'Hijyen odaklı süreç', 'Zamanında teslimat'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-brand-navy">
                    <BadgeCheck className="h-5 w-5 text-brand-aqua" aria-hidden="true" />
                    <span className="text-sm font-extrabold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-pad bg-white">
        <Reveal className="container-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-lg shadow-soft">
            <img src={banner} alt="Temizlik hizmeti uygulama alanı" className="h-full min-h-[320px] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/80 to-transparent p-6 text-white">
              <p className="text-sm font-bold">Halı, koltuk ve oto temizlikte kurumsal hizmet yaklaşımı.</p>
            </div>
          </div>
          <div>
            <span className="text-sm font-extrabold uppercase tracking-wide text-brand-aqua">Hakkımızda</span>
            <h2 className="mt-3 text-3xl font-black text-brand-navy sm:text-4xl">
              Güven, hijyen ve zamanında teslimat odağında çalışıyoruz.
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">{settings.aboutText}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['Kaliteli ekipman', 'Profesyonel makine ve ürünler'],
                ['Hijyen standartları', 'Temiz, ferah ve güvenilir sonuç'],
                ['Planlı süreç', 'Zamanında teslimat takibi'],
                ['Yerel hizmet', 'Kahramanmaraş odaklı hızlı destek'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg border border-slate-100 bg-brand-soft p-4">
                  <strong className="block text-sm font-extrabold text-brand-navy">{title}</strong>
                  <span className="mt-1 block text-sm text-slate-600">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section id="services" className="section-pad bg-brand-soft">
        <Reveal className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-extrabold uppercase tracking-wide text-brand-aqua">Hizmetlerimiz</span>
            <h2 className="mt-3 text-3xl font-black text-brand-navy sm:text-4xl">
              Ev, iş yeri ve araç içi temizlik için kapsamlı çözümler.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Her hizmette yüzeye uygun yöntem, güçlü ekipman ve hijyen odaklı uygulama kullanılır.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Reveal>
      </section>

      <section id="gallery" className="section-pad bg-white">
        <Reveal className="container-shell">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-extrabold uppercase tracking-wide text-brand-aqua">Galeri</span>
              <h2 className="mt-3 text-3xl font-black text-brand-navy sm:text-4xl">
                Öncesi ve sonrası temizlik görselleri.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-600">
              Galeri alanı admin panelden eklenen başlık, kategori ve görsellerle güncellenebilir yapıdadır.
            </p>
          </div>
          <Gallery images={gallery} />
        </Reveal>
      </section>

      <section id="why" className="section-pad bg-brand-navy text-white">
        <Reveal className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-extrabold uppercase tracking-wide text-cyan-200">Neden Biz?</span>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Temizlik hizmetinde güven veren detaylar.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyItems.map(({ title, text, Icon }) => (
              <article key={title} className="rounded-lg border border-white/10 bg-white/[0.08] p-5 hover:-translate-y-1 hover:bg-white/[0.12]">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-aqua text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-200">{text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="contact" className="section-pad bg-white">
        <Reveal className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="text-sm font-extrabold uppercase tracking-wide text-brand-aqua">İletişim</span>
            <h2 className="mt-3 text-3xl font-black text-brand-navy sm:text-4xl">
              Hizmet almak için bize ulaşın.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Formu doldurun veya WhatsApp üzerinden doğrudan mesaj gönderin. Gelen mesajlar admin panelde listelenir.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                { label: 'Firma', value: settings.firmName, Icon: Building2 },
                { label: 'Telefon / WhatsApp', value: formatPhone(settings.phone), Icon: Phone },
                { label: 'Adres', value: settings.address, Icon: MapPin },
                { label: 'Instagram', value: settings.instagram, Icon: Camera },
              ].map(({ label, value, Icon }) => (
                <div key={label} className="flex gap-4 rounded-lg border border-slate-100 bg-brand-soft p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand-blue shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="text-sm text-brand-navy">{label}</strong>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 bg-brand-soft p-5 shadow-soft sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </section>
    </>
  )
}
