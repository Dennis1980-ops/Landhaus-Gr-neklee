import { useState, useEffect } from 'react'
const IMAGES = [
  '/images/01_Außenansicht_Straßenseite.jpg',
  '/images/02_Außenansicht_Rückseite_und_Biergarten.jpg',
  '/images/03_Bar_und_kl._Speisesaal_1.jpg',
  '/images/14_Ferienwohnung_1.jpg'
]
export default function Slideshow(){
  const [i,setI]=useState(0)
  useEffect(()=>{
    const t=setInterval(()=>setI(prev=> (prev+1)%IMAGES.length), 4500)
    return ()=>clearInterval(t)
  },[])
  return (
    <section className="relative mb-8 rounded-lg overflow-hidden shadow">
      <div className="h-96 relative">
        {IMAGES.map((src,idx)=>(
          <img key={src} src={src} alt="" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${idx===i? 'opacity-100':'opacity-0'}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        <div className="absolute left-8 bottom-8 text-white">
          <h2 className="text-3xl font-serif font-bold">Willkommen im Landhaus Grüneklee</h2>
          <p className="mt-2 max-w-xl">Ihr Rückzugsort im Grünen — elegante Zimmer, feine Küche und herzliche Gastfreundschaft.</p>
        </div>
      </div>
    </section>
  )
}
