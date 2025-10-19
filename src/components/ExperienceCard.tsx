type Props = {
  title: string,
  company?: string,
  start?: string,
  end?: string,
  description?: string
}

export default function ExperienceCard({ title, company, start, end, description }: Props) {
  return (
    <article className="border p-4 rounded-md shadow-sm bg-white">
      <h3 className="font-semibold text-lg">{title}</h3>
      {company && <div className="text-sm text-slate-500">{company}</div>}
      <div className="text-sm text-slate-400 mt-2">{start} — {end || 'Présent'}</div>
      {description && <p className="mt-2 text-slate-600">{description}</p>}
    </article>
  )
}
