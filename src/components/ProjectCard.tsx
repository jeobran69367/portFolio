import Link from 'next/link'

type Props = {
  id: string
  title: string
  description?: string
  thumbnail?: string
  tags?: string[]
}

export default function ProjectCard({ id, title, description, thumbnail, tags }: Props) {
  return (
    <Link href={`/projects/${id}`} className="block rounded-lg overflow-hidden transition-transform hover:-translate-y-1">
      <div className="relative card overflow-hidden">
        {thumbnail ? (
          <img src={thumbnail} alt={title} className="w-full h-56 object-cover" />
        ) : (
          <div className="w-full h-56 bg-gradient-to-br from-slate-50 to-white flex items-center justify-center text-slate-400">No image</div>
        )}
        <div className="absolute left-3 top-3 bg-black/60 text-white text-xs px-2 py-1 rounded">Project</div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg leading-tight">{title}</h3>
        {description && <p className="mt-2 text-sm text-slate-600 line-clamp-3">{description}</p>}
        {tags && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span key={t} className="text-xs bg-slate-100 px-2 py-1 rounded">{t}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
