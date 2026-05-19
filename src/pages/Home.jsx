import React from 'react'
import banner from '../assets/images/banner.png'
import services from '../data/services'
import ServiceCard from '../components/ServiceCard'
import Gallery from '../components/Gallery'
import ContactForm from '../components/ContactForm'

export default function Home(){
  const galleryImages = []
  for(let i=1;i<=6;i++) galleryImages.push({src:`/src/assets/images/banner.png`, title:'Örnek'})

  return (
    <div>
      <section className="relative">
        <img src={banner} alt="banner" className="w-full h-[60vh] object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-2xl p-4">
            <h1 className="text-3xl md:text-5xl font-bold">Kahramanmaraş Yiğit Halı ve Koltuk Yıkama</h1>
            <p className="mt-4">Halı, koltuk, oto iç temizlik, yorgan, baza ve stor perde yıkamada profesyonel temizlik hizmeti.</p>
            <div className="mt-6 flex gap-3 justify-center">
              <a href="#services" className="bg-white text-teal-700 px-4 py-2 rounded">Hizmetlerimizi İnceleyin</a>
              <a href={`https://wa.me/${process.env.VITE_WHATSAPP||'905300000000'}`} className="bg-green-500 text-white px-4 py-2 rounded">WhatsApp'tan Ulaşın</a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Hizmetlerimiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {services.map(s=> <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>

      <section id="gallery" className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Galeri</h2>
        <Gallery images={galleryImages} />
      </section>

      <section id="contact" className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">İletişim</h2>
        <ContactForm />
      </section>
    </div>
  )
}
