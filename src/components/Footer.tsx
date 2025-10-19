export default function Footer() {
  return (
    <footer className="border-t mt-12 py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-sm text-slate-600 flex justify-between items-center">
        <div>© {new Date().getFullYear()} — MonPortfolio</div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Contact</a>
          <a href="#" className="hover:underline">Mentions légales</a>
        </div>
      </div>
    </footer>
  )
}
