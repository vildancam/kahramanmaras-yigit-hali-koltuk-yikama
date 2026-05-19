import React from 'react'
import playClick from '../utils/playClickSound'

export default function ServiceCard({service}){
  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition" onClick={playClick}>
      <div className="h-12 w-12 bg-teal-100 rounded flex items-center justify-center">I</div>
      <h3 className="mt-4 font-semibold">{service.title}</h3>
      <p className="mt-2 text-sm text-gray-600">{service.desc}</p>
      <button className="mt-4 text-teal-600" onClick={playClick}>Detaylı Bilgi</button>
    </div>
  )
}
