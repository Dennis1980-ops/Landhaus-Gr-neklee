import Head from 'next/head'
import Link from 'next/link'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'

export default function Hotel() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <Head><title>Hotel – Landhaus Grüneklee</title></Head>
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
          <Link href="/hotel"><a className="px-3 py-2 rounded text-sm font-medium bg-transparent text-slate-700">Hotel</a></Link>
          <Link href="/restaurant"><a className="px-3 py-2 rounded text-sm font-medium text-slate-700 hover:bg-slate-100">Restaurant</a></Link>
          <Link href="/booking"><a className="px-3 py-2 rounded text-sm font-medium text-white bg-grueneklee-500">Buchen</a></Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        <section className="py-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Unsere Zimmer</h2>
          <p className="text-slate-700 mb-6">Eine Auswahl unserer Zimmer und der Ferienwohnung. Klicken Sie auf ein Bild für mehr Details.</p>
          <Gallery />
        </section>
      </main>
      <Footer />
    </div>
  )
}
