import React from 'react'
import logo from '../assets/images/yigitkoltukyikama.png'

export default function Footer(){
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
        <div>
          <img src={logo} alt="logo" className="h-12 w-12 object-contain" />
          <p className="mt-2 text-gray-600">Profesyonel temizlik hizmetleri - Kahramanmaraş</p>
        </div>
        <div>
          <h4 className="font-semibold">Hizmetler</h4>
          <ul className="mt-2 text-gray-600">
            <li>Halı Yıkama</li>
            <li>Koltuk Yıkama</li>
            <li>Oto İç Temizlik</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">İletişim</h4>
          <p className="mt-2 text-gray-600">Tel/WhatsApp: {process.env.VITE_WHATSAPP || '+90 530 000 0000'}</p>
        </div>
      </div>
      <div className="bg-gray-50 py-4 text-center text-sm text-gray-500">© 2026 Kahramanmaraş Yiğit Halı ve Koltuk Yıkama. Tüm hakları saklıdır.</div>
    </footer>
  )
}
