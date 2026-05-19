import { CheckCircle2, ChevronLeft, ChevronRight, Phone } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import logo from '../assets/logo.png'
import { getCallUrl, getWhatsAppUrl } from '../utils/config'
import playClickSound from '../utils/playClickSound'

const slideDelay = 5200

export default function HeroSlider({ settings, banner }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const slides = useMemo(
    () => [
      {
        title: settings.heroTitle,
        description: settings.heroDescription,
        image: banner,
        actions: [
          { label: 'Hizmetlerimizi İnceleyin', type: 'scroll', target: 'services' },
          { label: 'WhatsApp’tan Ulaşın', type: 'link', href: getWhatsAppUrl(settings), variant: 'whatsapp' },
        ],
      },
      {
        title: 'Hijyenik ve Güvenilir Temizlik',
        description: 'Profesyonel ekipmanlarımızla yaşam alanlarınızda derinlemesine temizlik sağlıyoruz.',
        image: banner,
        actions: [{ label: 'Fiyat Al', type: 'link', href: getCallUrl(settings), variant: 'primary' }],
      },
      {
        title: 'Kahramanmaraş’ta Yerel Hizmet',
        description: 'Halı, koltuk, araç içi ve yatak temizliğinde kaliteli, hızlı ve güvenilir hizmet.',
        image: banner,
        actions: [{ label: 'Hemen Ara', type: 'link', href: getCallUrl(settings), variant: 'primary' }],
      },
    ],
    [banner, settings],
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, slideDelay)

    return () => window.clearInterval(timer)
  }, [slides.length])

  function goToSlide(index) {
    playClickSound()
    setActiveIndex(index)
  }

  function goNext() {
    goToSlide((activeIndex + 1) % slides.length)
  }

  function goPrev() {
    goToSlide((activeIndex - 1 + slides.length) % slides.length)
  }

  function handleAction(action) {
    playClickSound()

    if (action.type === 'scroll') {
      document.getElementById(action.target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div className="relative min-h-[640px]">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              index === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-hidden={index !== activeIndex}
          >
            {slide.image ? (
              <img
                src={slide.image}
                alt=""
                className="h-full min-h-[640px] w-full object-cover"
              />
            ) : (
              <div className="h-full min-h-[640px] w-full bg-brand-navy" />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,48,74,0.94),rgba(8,48,74,0.72)_45%,rgba(8,48,74,0.34))]" />
          </div>
        ))}

        <div className="relative z-10 container-shell grid min-h-[640px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-cyan-50 backdrop-blur">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Kahramanmaraş’ta profesyonel temizlik
            </div>

            <div className="relative min-h-[260px]">
              {slides.map((slide, index) => (
                <div
                  key={slide.title}
                  className={`transition duration-700 ease-out ${
                    index === activeIndex
                      ? 'translate-y-0 opacity-100'
                      : 'pointer-events-none absolute inset-x-0 top-0 translate-y-4 opacity-0'
                  }`}
                >
                  <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-6 max-w-2xl text-base leading-8 text-cyan-50 sm:text-lg">
                    {slide.description}
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    {slide.actions.map((action) =>
                      action.type === 'scroll' ? (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => handleAction(action)}
                          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 py-4 text-sm font-extrabold text-brand-navy shadow-soft hover:-translate-y-0.5"
                        >
                          {action.label}
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      ) : (
                        <a
                          key={action.label}
                          href={action.href}
                          target={action.href?.startsWith('http') ? '_blank' : undefined}
                          rel={action.href?.startsWith('http') ? 'noreferrer' : undefined}
                          onClick={() => handleAction(action)}
                          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 py-4 text-sm font-extrabold text-white shadow-soft hover:-translate-y-0.5 ${
                            action.variant === 'whatsapp'
                              ? 'bg-emerald-500 hover:bg-emerald-600'
                              : 'bg-brand-aqua hover:bg-brand-blue'
                          }`}
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          {action.label}
                        </a>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                ['Halı & Koltuk', 'Derinlemesine temizlik'],
                ['Oto İç Temizlik', 'Detaylı araç hijyeni'],
                ['Stor & Yorgan', 'Güvenli yıkama süreci'],
              ].map(([title, text]) => (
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
                    <CheckCircle2 className="h-5 w-5 text-brand-aqua" aria-hidden="true" />
                    <span className="text-sm font-extrabold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-20">
          <div className="container-shell flex items-center justify-between gap-4">
            <div className="flex gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => goToSlide(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === activeIndex ? 'w-9 bg-white' : 'w-3 bg-white/45 hover:bg-white/80'
                  }`}
                  aria-label={`${index + 1}. slayta geç`}
                  aria-current={index === activeIndex}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur hover:bg-white hover:text-brand-navy"
                aria-label="Önceki slayt"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur hover:bg-white hover:text-brand-navy"
                aria-label="Sonraki slayt"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
