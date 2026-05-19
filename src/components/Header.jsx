import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/images/yigitkoltukyikama.png'
import playClick from '../utils/playClickSound'

export default function Header(){
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={playClick}>
          <img src={logo} alt="logo" className="h-10 w-10 object-contain" />
          <div>
            <div className="font-bold">Kahramanmaraş Yiğit</div>
            <div className="text-sm text-gray-500">Halı & Koltuk Yıkama</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" onClick={playClick}>Ana Sayfa</Link>
          <Link to="#about" onClick={playClick}>Hakkımızda</Link>
          <Link to="#services" onClick={playClick}>Hizmetlerimiz</Link>
          <Link to="#gallery" onClick={playClick}>Galeri</Link>
          <Link to="#why" onClick={playClick}>Neden Biz?</Link>
          <Link to="#contact" onClick={playClick}>İletişim</Link>
        </nav>
        <div className="flex items-center gap-3">
          <a className="bg-teal-500 text-white px-4 py-2 rounded-md shadow" href={`https://wa.me/${process.env.VITE_WHATSAPP || '905300000000'}`} onClick={playClick}>
            WhatsApp ile İletişim
          </a>
        </div>
      </div>
    </header>
  )
}
