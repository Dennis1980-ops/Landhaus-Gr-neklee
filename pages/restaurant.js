import Head from 'next/head'
import Link from 'next/link'
import Footer from '../components/Footer'

export default function Restaurant() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <Head><title>Restaurant – Landhaus Grüneklee</title></Head>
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
          <Link href="/restaurant"><a className="px-3 py-2 rounded text-sm font-medium bg-transparent text-slate-700">Restaurant</a></Link>
          <Link href="/booking"><a className="px-3 py-2 rounded text-sm font-medium text-white bg-grueneklee-500">Buchen</a></Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        <section className="py-12 grid md:grid-cols-2 gap-6 items-start">
          <div className="rounded-lg overflow-hidden shadow">
            <img alt="Bar & Speisesaal" src="/images/03_Bar_und_kl._Speisesaal_1.jpg" className="w-full h-64 object-cover" />
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-serif text-lg mb-2">Regionale Küche</h3>
            <p className="text-slate-700">Unsere Küche verwendet regionale und saisonale Zutaten. Wir bieten eine wechselnde Wochenkarte sowie Sonntagsbrunch und kleine Feiern auf Anfrage.</p>
            <div className="mt-6">
              <a href="/booking" className="inline-block px-4 py-2 bg-grueneklee-500 text-white rounded-md">Tisch reservieren</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
