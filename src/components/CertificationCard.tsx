type Props = {
  name: string,
  issuer?: string,
  date?: string,
  url?: string
}

export default function CertificationCard({ name, issuer, date, url }: Props) {
  return (
    <article className="border p-3 rounded bg-white">
      <h4 className="font-medium">{name}</h4>
      {issuer && <div className="text-sm text-slate-500">{issuer}</div>}
      {date && <div className="text-sm text-slate-400">{date}</div>}
      {url && <a href={url} className="text-sm text-blue-600">Voir la certification</a>}
    </article>
  )
}
