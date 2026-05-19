export const SITE_DEFAULTS = {
  name: 'Kahramanmaraş Yiğit Halı ve Koltuk Yıkama',
  phone: '+90 530 000 00 00',
  whatsapp:
    import.meta.env.VITE_WHATSAPP_NUMBER ||
    import.meta.env.VITE_WHATSAPP ||
    '+905300000000',
  instagram: '@yigithaliyikama',
  address: 'Kahramanmaraş merkez ve çevre ilçeler',
}

export function normalizePhone(value = '') {
  return String(value).replace(/\D/g, '')
}

export function formatPhone(value = '') {
  const clean = normalizePhone(value)
  if (clean.startsWith('90') && clean.length === 12) {
    return `+90 ${clean.slice(2, 5)} ${clean.slice(5, 8)} ${clean.slice(8, 10)} ${clean.slice(10)}`
  }
  return value || SITE_DEFAULTS.phone
}

export function getWhatsAppUrl(settings = SITE_DEFAULTS) {
  const number = normalizePhone(settings.whatsapp || settings.phone || SITE_DEFAULTS.whatsapp)
  return `https://wa.me/${number}`
}
