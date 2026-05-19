export const siteConfig = {
  companyName: 'Kahramanmaraş Yiğit Halı ve Koltuk Yıkama',
  phone: '05423600489',
  whatsappNumber: '905423600489',
  whatsappDisplay: '05423600489',
  whatsappUrl: 'https://wa.me/905423600489',
  callUrl: 'tel:05423600489',
  instagram: 'Kahramanmaraş_yigit_yikama',
  instagramUrl: 'https://www.instagram.com/Kahramanmaraş_yigit_yikama',
  address: 'Kahramanmaraş / Merkez',
}

export const SITE_DEFAULTS = {
  name: siteConfig.companyName,
  phone: siteConfig.phone,
  whatsapp: siteConfig.whatsappNumber,
  instagram: siteConfig.instagram,
  instagramUrl: siteConfig.instagramUrl,
  address: siteConfig.address,
}

export function normalizePhone(value = '') {
  return String(value).replace(/\D/g, '')
}

export function formatPhone(value = '') {
  const clean = normalizePhone(value)
  if (clean.startsWith('90') && clean.length === 12) {
    return `+90 ${clean.slice(2, 5)} ${clean.slice(5, 8)} ${clean.slice(8, 10)} ${clean.slice(10)}`
  }
  if (clean.startsWith('0') && clean.length === 11) {
    return `${clean.slice(0, 4)} ${clean.slice(4, 7)} ${clean.slice(7, 9)} ${clean.slice(9)}`
  }
  return value || SITE_DEFAULTS.phone
}

export function toWhatsAppNumber(value = '') {
  const clean = normalizePhone(value)
  if (!clean) return siteConfig.whatsappNumber
  if (clean.startsWith('90')) return clean
  if (clean.startsWith('0')) return `90${clean.slice(1)}`
  if (clean.length === 10) return `90${clean}`
  return clean
}

export function getWhatsAppUrl(settings = SITE_DEFAULTS) {
  const number = toWhatsAppNumber(settings.whatsapp || settings.phone || SITE_DEFAULTS.whatsapp)
  return `https://wa.me/${number}`
}

export function getCallUrl(settings = SITE_DEFAULTS) {
  const phone = settings.phone || siteConfig.phone
  return `tel:${normalizePhone(phone) || siteConfig.phone}`
}

export function getInstagramUrl(settings = SITE_DEFAULTS) {
  return `https://www.instagram.com/${settings.instagram || siteConfig.instagram}`
}
