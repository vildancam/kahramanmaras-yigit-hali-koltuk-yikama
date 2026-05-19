import defaultGallery from '../data/gallery'
import defaultServices from '../data/services'
import { SITE_DEFAULTS } from './config'

export const STORAGE_KEYS = {
  services: 'yk_services',
  gallery: 'yk_gallery',
  messages: 'yk_messages',
  settings: 'yk_settings',
  adminAuth: 'yk_admin_auth',
}

const defaultSettings = {
  firmName: SITE_DEFAULTS.name,
  phone: SITE_DEFAULTS.phone,
  whatsapp: SITE_DEFAULTS.whatsapp,
  instagram: SITE_DEFAULTS.instagram,
  instagramUrl: SITE_DEFAULTS.instagramUrl,
  address: SITE_DEFAULTS.address,
  heroTitle: 'Kahramanmaraş Yiğit Halı ve Koltuk Yıkama',
  heroDescription:
    'Halı, koltuk, oto iç temizlik, yorgan, baza ve stor perde yıkamada profesyonel temizlik hizmeti.',
  aboutText:
    'Kahramanmaraş Yiğit Halı ve Koltuk Yıkama olarak halı, koltuk, oto iç temizlik, yorgan, baza, yatak ve stor perde temizliğinde güven veren profesyonel çözümler sunuyoruz. Kaliteli ekipman, hijyen odaklı uygulama, zamanında teslimat ve müşteri memnuniyeti ilkeleriyle yaşam alanlarınızı daha ferah hale getiriyoruz.',
}

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage)
}

function readJson(key, fallback) {
  if (!canUseStorage()) return fallback

  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  if (!canUseStorage()) return

  window.localStorage.setItem(key, JSON.stringify(value))
  window.dispatchEvent(new CustomEvent('yk-data-change', { detail: { key } }))
}

function migrateSettings(settings) {
  const migrated = { ...settings }

  if (!migrated.phone || migrated.phone === '+90 530 000 00 00') migrated.phone = SITE_DEFAULTS.phone
  if (!migrated.whatsapp || migrated.whatsapp === '+905300000000') migrated.whatsapp = SITE_DEFAULTS.whatsapp
  if (!migrated.instagram || migrated.instagram === '@yigithaliyikama') migrated.instagram = SITE_DEFAULTS.instagram
  if (!migrated.address || migrated.address === 'Kahramanmaraş merkez ve çevre ilçeler') {
    migrated.address = SITE_DEFAULTS.address
  }

  return migrated
}

export function getSettings() {
  return migrateSettings({ ...defaultSettings, ...readJson(STORAGE_KEYS.settings, {}) })
}

export function saveSettings(settings) {
  writeJson(STORAGE_KEYS.settings, { ...getSettings(), ...settings })
}

export function getServices() {
  return readJson(STORAGE_KEYS.services, defaultServices)
}

export function saveServices(services) {
  writeJson(STORAGE_KEYS.services, services)
}

export function getGallery() {
  return readJson(STORAGE_KEYS.gallery, defaultGallery)
}

export function saveGallery(gallery) {
  writeJson(STORAGE_KEYS.gallery, gallery)
}

export function getMessages() {
  return readJson(STORAGE_KEYS.messages, [])
}

export function saveMessages(messages) {
  writeJson(STORAGE_KEYS.messages, messages)
}

export function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}
