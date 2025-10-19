import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="w-full border-b py-4 bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="font-semibold">MonPortfolio</Link>
        <div className="space-x-4">
          <Link href="/" className="text-slate-600">Accueil</Link>
          <Link href="/about" className="text-slate-600">À propos</Link>
          <Link href="/experiences" className="text-slate-600">Expérience</Link>
          <Link href="/projects" className="text-slate-600">Projets</Link>
        </div>
      </div>
    </nav>
  )
}
