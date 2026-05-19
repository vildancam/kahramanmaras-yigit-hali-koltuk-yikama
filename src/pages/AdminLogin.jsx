import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../assets/images/yigitkoltukyikama.png'

export default function AdminLogin(){
  const [email,setEmail]=useState('')
  const [pass,setPass]=useState('')
  const [err,setErr]=useState(null)
  const nav = useNavigate()

  function handle(e){
    e.preventDefault()
    if(email==='admin@admin.com' && pass==='Admin.123'){
      nav('/admin/dashboard')
    }else{
      setErr('Giriş bilgileri hatalı')
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">
        <div className="flex items-center gap-3 mb-4">
          <img src={logo} alt="logo" className="h-12 w-12" />
          <h3 className="text-xl font-semibold">Admin Girişi</h3>
        </div>
        <form onSubmit={handle} className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="E-posta" value={email} onChange={e=>setEmail(e.target.value)} />
          <input type="password" className="w-full p-2 border rounded" placeholder="Şifre" value={pass} onChange={e=>setPass(e.target.value)} />
          <button className="w-full bg-teal-600 text-white p-2 rounded">Giriş</button>
          {err && <div className="text-red-500">{err}</div>}
        </form>
      </div>
    </div>
  )
}
