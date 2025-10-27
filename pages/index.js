import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import Slideshow from '../components/Slideshow'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <Head>
        <title>Landhaus Grüneklee</title>
        <meta name="description" content="Landhaus Grüneklee – Hotel & Restaurant" />
      </Head>
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-grueneklee-100 rounded-full flex items-center justify-center shadow">
            <span className="font-serif text-2xl text-grueneklee-500">G</span>
          </div>
          <div>
            <h1 className="text-2xl font-serif">Landhaus Grüneklee</h1>
            <p className="text-sm text-slate-600">Hotel & Restaurant — Ruhe. Genuss. Natur.</p>
          </div>
        </div>
        <nav className="flex gap-4 items-center">
          <Link href="/"><a className="px-3 py-2 rounded text-sm font-medium bg-transparent text-slate-700">Start</a></Link>
          <Link href="/hotel"><a className="px-3 py-2 rounded text-sm font-medium text-slate-700 hover:bg-slate-100">Hotel</a></Link>
          <Link href="/restaurant"><a className="px-3 py-2 rounded text-sm font-medium text-slate-700 hover:bg-slate-100">Restaurant</a></Link>
          <Link href="/booking"><a className="px-3 py-2 rounded text-sm font-medium text-white bg-grueneklee-500">Buchen</a></Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        <Slideshow />
        <section className="py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-4">Willkommen im Landhaus Grüneklee</h2>
            <p className="text-slate-700 mb-6">Willkommen im Landhaus Grüneklee – Ihrem Rückzugsort im Grünen. Genießen Sie elegante Zimmer, feine Küche und die Ruhe der Natur.</p>
            <div className="flex gap-3">
              <Link href="/booking"><a className="px-5 py-3 bg-grueneklee-500 text-white rounded-md shadow">Jetzt Zimmer buchen</a></Link>
              <Link href="/restaurant"><a className="px-5 py-3 border rounded-md text-slate-700">Mehr erfahren</a></Link>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden shadow">
            <img alt="Landhaus" src="/images/01_Außenansicht_Straßenseite.jpg" className="w-full h-80 object-cover" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
