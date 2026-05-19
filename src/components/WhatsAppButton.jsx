import React from 'react'
import { SITE } from '../utils/config'

export default function WhatsAppButton(){
  const number = SITE.whatsapp.replace(/\D/g, '')
  return (
    <a href={`https://wa.me/${number}`} target="_blank" rel="noreferrer" className="fixed right-4 bottom-6 bg-green-500 p-4 rounded-full shadow-lg text-white">
      WhatsApp
    </a>
  )
}
