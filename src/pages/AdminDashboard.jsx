import {
  Home,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Settings,
  WashingMachine,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import Dashboard from '../admin/Dashboard'
import GalleryManager from '../admin/GalleryManager'
import MessagesManager from '../admin/MessagesManager'
import ServicesManager from '../admin/ServicesManager'
import SettingsManager from '../admin/SettingsManager'
import playClickSound from '../utils/playClickSound'
import {
  getGallery,
  getMessages,
  getServices,
  getSettings,
  saveGallery,
  saveMessages,
  saveServices,
  saveSettings,
  STORAGE_KEYS,
} from '../utils/storage'
import AdminLogin from './AdminLogin'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'services', label: 'Hizmet Yönetimi', Icon: WashingMachine },
  { id: 'gallery', label: 'Galeri Yönetimi', Icon: ImagePlus },
  { id: 'messages', label: 'İletişim Mesajları', Icon: MessageSquareText },
  { id: 'settings', label: 'Site Ayarları', Icon: Settings },
]

export default function AdminDashboard() {
  const [isAuthenticated, setAuthenticated] = useState(
    () => window.localStorage.getItem(STORAGE_KEYS.adminAuth) === 'true',
  )
  const [activeTab, setActiveTab] = useState('dashboard')
  const [services, setServicesState] = useState(() => getServices())
  const [gallery, setGalleryState] = useState(() => getGallery())
  const [messages, setMessagesState] = useState(() => getMessages())
  const [settings, setSettingsState] = useState(() => getSettings())

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setAuthenticated(true)} />
  }

  function updateServices(nextServices) {
    setServicesState(nextServices)
    saveServices(nextServices)
  }

  function updateGallery(nextGallery) {
    setGalleryState(nextGallery)
    saveGallery(nextGallery)
  }

  function updateMessages(nextMessages) {
    setMessagesState(nextMessages)
    saveMessages(nextMessages)
  }

  function updateSettings(nextSettings) {
    setSettingsState(nextSettings)
    saveSettings(nextSettings)
  }

  function logout() {
    playClickSound()
    window.localStorage.removeItem(STORAGE_KEYS.adminAuth)
    setAuthenticated(false)
  }

  const panel = {
    dashboard: <Dashboard services={services} gallery={gallery} messages={messages} settings={settings} />,
    services: <ServicesManager services={services} onChange={updateServices} />,
    gallery: <GalleryManager gallery={gallery} onChange={updateGallery} />,
    messages: <MessagesManager messages={messages} onChange={updateMessages} />,
    settings: <SettingsManager settings={settings} onChange={updateSettings} />,
  }[activeTab]

  return (
    <div className="min-h-screen bg-brand-soft">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white p-5 shadow-soft lg:block">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
          <img src={logo} alt="Firma logosu" className="h-12 w-12 object-contain" />
          <div>
            <strong className="block text-sm font-black text-brand-navy">Yiğit Admin</strong>
            <span className="text-xs font-semibold text-slate-500">Yönetim Paneli</span>
          </div>
        </div>

        <nav className="mt-6 grid gap-2" aria-label="Admin menüsü">
          {menuItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                playClickSound()
                setActiveTab(id)
              }}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-extrabold ${
                activeTab === id
                  ? 'bg-brand-aqua text-white shadow-soft'
                  : 'text-slate-600 hover:bg-brand-mint hover:text-brand-navy'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        <div className="absolute inset-x-5 bottom-5 grid gap-2">
          <Link
            to="/"
            onClick={playClickSound}
            className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-brand-blue hover:bg-brand-mint"
          >
            <Home className="h-5 w-5" aria-hidden="true" />
            Siteye Dön
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-3 rounded-lg border border-red-100 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
            Çıkış Yap
          </button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Firma logosu" className="h-10 w-10 object-contain" />
              <strong className="text-sm font-black text-brand-navy">Yiğit Admin</strong>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-100 text-red-600"
              aria-label="Çıkış yap"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1" aria-label="Mobil admin menüsü">
            {menuItems.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  playClickSound()
                  setActiveTab(id)
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-extrabold ${
                  activeTab === id ? 'bg-brand-aqua text-white' : 'bg-brand-mint text-brand-navy'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </nav>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{panel}</main>
      </div>
    </div>
  )
}
