import React, {useState} from 'react'

export default function ContactForm(){
  const [form, setForm] = useState({name:'',phone:'',message:''})
  const [ok, setOk] = useState(null)

  function handleChange(e){
    setForm({...form,[e.target.name]: e.target.value})
  }

  function handleSubmit(e){
    e.preventDefault()
    if(!form.name || !form.phone || !form.message){
      setOk(false)
      return
    }
    const messages = JSON.parse(localStorage.getItem('messages')||'[]')
    messages.unshift({...form, createdAt: new Date().toISOString()})
    localStorage.setItem('messages', JSON.stringify(messages))
    setForm({name:'',phone:'',message:''})
    setOk(true)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Ad Soyad" className="w-full p-2 border rounded" />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Telefon" className="w-full p-2 border rounded" />
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Mesaj" className="w-full p-2 border rounded" />
      <button className="bg-teal-600 text-white px-4 py-2 rounded">Gönder</button>
      {ok===false && <div className="text-red-500">Lütfen tüm alanları doldurun.</div>}
      {ok===true && <div className="text-green-600">Mesajınız alındı, teşekkürler.</div>}
    </form>
  )
}
