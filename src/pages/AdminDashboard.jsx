import React from 'react'

export default function AdminDashboard(){
  const messages = JSON.parse(localStorage.getItem('messages')||'[]')
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">Toplam Hizmet: 8</div>
        <div className="bg-white p-4 rounded shadow">Galeri Görseli: 6</div>
        <div className="bg-white p-4 rounded shadow">Gelen Mesaj: {messages.length}</div>
      </div>

      <section className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Gelen Mesajlar</h3>
        {messages.length===0 && <div className="text-sm text-gray-500">Henüz mesaj yok.</div>}
        <ul>
          {messages.map((m,i)=>(
            <li key={i} className="border-b py-2">
              <div className="font-semibold">{m.name} - {m.phone}</div>
              <div className="text-sm">{m.message}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
