import { useState } from 'react'
const IMAGES = [
  {src:'/images/09_Zimmer_1.jpg', title:'Zimmer 1'},
  {src:'/images/10_Zimmer_2.jpg', title:'Zimmer 2'},
  {src:'/images/11_Zimmer_3.jpg', title:'Zimmer 3'},
  {src:'/images/12_Zimmer_4.jpg', title:'Zimmer 4'},
  {src:'/images/13_Zimmer_5.jpg', title:'Zimmer 5'},
  {src:'/images/14_Ferienwohnung_1.jpg', title:'Ferienwohnung 1'},
  {src:'/images/15_Ferienwohnung_2.jpg', title:'Ferienwohnung 2'},
  {src:'/images/16_Ferienwohnung_3.jpg', title:'Ferienwohnung 3'}
]

export default function Gallery(){
  const [light, setLight] = useState(null)
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-4">
        {IMAGES.map((img)=>(
          <div key={img.src} className="bg-white rounded-lg overflow-hidden shadow">
            <button onClick={()=>setLight(img)} className="w-full text-left">
              <img src={img.src} alt={img.title} className="w-full h-48 object-cover" />
              <div className="p-3">
                <h4 className="font-semibold">{img.title}</h4>
                <p className="text-sm text-slate-600">Kurzbeschreibung zu {img.title}.</p>
              </div>
            </button>
          </div>
        ))}
      </div>
      {light && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={()=>setLight(null)}>
          <div className="bg-white rounded shadow max-w-4xl w-full mx-4 overflow-hidden">
            <img src={light.src} alt={light.title} className="w-full h-96 object-cover" />
            <div className="p-4">
              <h3 className="font-serif text-xl">{light.title}</h3>
              <p className="text-sm text-slate-700 mt-2">Detaillierte Beschreibung von {light.title}.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
