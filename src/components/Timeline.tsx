type Item = {
  title: string
  company?: string
  start?: string
  end?: string
  description?: string
}

export default function Timeline({ items }: { items: Item[] }) {
  return (
    <div className="border-l pl-6">
      {items.map((it, i) => (
        <div key={i} className="mb-6">
          <div className="-ml-6 flex items-center gap-3">
            <div className="w-3 h-3 bg-blue-600 rounded-full" />
            <div>
              <div className="font-semibold">{it.title} {it.company && <span className="text-slate-500">@ {it.company}</span>}</div>
              <div className="text-sm text-slate-500">{it.start} — {it.end ?? 'Présent'}</div>
            </div>
          </div>
          {it.description && <p className="mt-2 text-slate-600">{it.description}</p>}
        </div>
      ))}
    </div>
  )
}
