export default function Footer(){ return (
  <footer className="bg-white border-t mt-12">
    <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h3 className="font-semibold">Landhaus Grüneklee</h3>
        <p className="text-sm text-slate-600">Hauptstraße 12 · 12345 Musterstadt</p>
        <p className="text-sm text-slate-600">Telefon: +49 123 456789 · E-Mail: info@grueneklee.de</p>
      </div>
      <div className="text-sm text-slate-600">© {new Date().getFullYear()} Landhaus Grüneklee</div>
    </div>
  </footer>
)}