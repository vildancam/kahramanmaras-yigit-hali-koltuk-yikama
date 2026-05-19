import { MessageSquareText } from 'lucide-react'
import { getWhatsAppUrl, siteConfig } from '../utils/config'
import playClickSound from '../utils/playClickSound'
import { getSettings } from '../utils/storage'

export default function WhatsAppButton() {
  const settings = getSettings()

  return (
    <a
      href={getWhatsAppUrl(settings)}
      target="_blank"
      rel="noreferrer"
      onClick={playClickSound}
      className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lift hover:-translate-y-1 hover:bg-emerald-600 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
      aria-label={`${siteConfig.whatsappDisplay} WhatsApp ile iletişime geç`}
    >
      <MessageSquareText className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-sm font-extrabold sm:inline">WhatsApp</span>
    </a>
  )
}
