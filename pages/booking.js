import Head from 'next/head'
import Link from 'next/link'
import Footer from '../components/Footer'
import { useState } from 'react'

const ROOMS = [
  { id: 'room1', label: 'Zimmer 1', price: 89 },
  { id: 'room2', label: 'Zimmer 2', price: 95 },
  { id: 'room3', label: 'Zimmer 3', price: 105 },
  { id: 'room4', label: 'Zimmer 4', price: 115 },
  { id: 'room5', label: 'Zimmer 5', price: 129 },
  { id: 'apt', label: 'Ferienwohnung', price: 179 }
]

export default function Booking() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', room:'room1', checkin:'', checkout:'', guests:2, message:'' })
  const [confirmed, setConfirmed] = useState(null)
  const [total, setTotal] = useState(0)

  function handleChange(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); calcTotal({...form,[name]:value}) }
  function calcTotal(f){
    const room = ROOMS.find(r=>r.id===f.room)
    if(!f.checkin || !f.checkout) return setTotal(0)
    const d1 = new Date(f.checkin); const d2 = new Date(f.checkout)
    const days = Math.max(0, Math.round((d2-d1)/(1000*60*60*24)))
    setTotal(days * (room?room.price:0))
  }
  function onSubmit(e){ e.preventDefault(); setConfirmed({ok:true, msg:'Ihre Buchungsanfrage wurde gesendet. Wir melden uns zeitnah.'}) }

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <Head><title>Buchen – Landhaus Grüneklee</title></Head>
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-grueneklee-100 rounded-full flex items-center justify-center shadow">
            <span className="font-serif text-2xl text-grueneklee-500">G</span>
          </div>
          <div>
            <h1 className="text-2xl font-serif">Landhaus Grüneklee</h1>
          </div>
        </div>
        <nav className="flex gap-4 items-center">
          <Link href="/"><a className="px-3 py-2 rounded text-sm font-medium text-slate-700">Start</a></Link>
          <Link href="/hotel"><a className="px-3 py-2 rounded text-sm font-medium text-slate-700">Hotel</a></Link>
          <Link href="/restaurant"><a className="px-3 py-2 rounded text-sm font-medium text-slate-700">Restaurant</a></Link>
          <Link href="/booking"><a className="px-3 py-2 rounded text-sm font-medium bg-grueneklee-500 text-white">Buchen</a></Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-20">
        <section className="py-12 bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-serif font-bold mb-4">Zimmer reservieren</h2>
          <form onSubmit={onSubmit} className="grid gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <label className="flex flex-col text-sm">
                Name*
                <input name="name" value={form.name} onChange={handleChange} className="mt-1 border rounded px-3 py-2" required />
              </label>
              <label className="flex flex-col text-sm">
                E-Mail*
                <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 border rounded px-3 py-2" required />
              </label>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <label className="flex flex-col text-sm">
                Telefon
                <input name="phone" value={form.phone} onChange={handleChange} className="mt-1 border rounded px-3 py-2" />
              </label>
              <label className="flex flex-col text-sm">
                Zimmer
                <select name="room" value={form.room} onChange={handleChange} className="mt-1 border rounded px-3 py-2">
                  {ROOMS.map(r=>(<option key={r.id} value={r.id}>{r.label} — €{r.price}/Nacht</option>))}
                </select>
              </label>
              <label className="flex flex-col text-sm">
                Gäste
                <input name="guests" type="number" min={1} value={form.guests} onChange={handleChange} className="mt-1 border rounded px-3 py-2" />
              </label>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <label className="flex flex-col text-sm">
                Check-in*
                <input name="checkin" type="date" value={form.checkin} onChange={handleChange} className="mt-1 border rounded px-3 py-2" required />
              </label>
              <label className="flex flex-col text-sm">
                Check-out*
                <input name="checkout" type="date" value={form.checkout} onChange={handleChange} className="mt-1 border rounded px-3 py-2" required />
              </label>
            </div>
            <label className="flex flex-col text-sm">
              Nachricht
              <textarea name="message" value={form.message} onChange={handleChange} className="mt-1 border rounded px-3 py-2" rows={4} />
            </label>
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-700">Gesamt (geschätzt): <strong>€{total}</strong></div>
              <button type="submit" className="px-4 py-2 bg-grueneklee-500 text-white rounded-md">Buchungsanfrage senden</button>
            </div>
            {confirmed && <div className="mt-4 p-3 bg-green-50 text-green-800 rounded">{confirmed.msg}</div>}
          </form>
        </section>
      </main>
      <Footer />
    </div>
  )
}
