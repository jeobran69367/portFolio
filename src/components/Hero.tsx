type Props = {
  profile?: {
    full_name?: string
    headline?: string
    bio?: string
  avatar_url?: string
  website?: string
  }
}

export default function Hero({ profile }: Props) {
  const name = profile?.full_name ?? ''
  const headline = profile?.headline ?? 'Développeur Fullstack — Next.js · Supabase'
  const bio = profile?.bio ?? 'Portfolio professionnel présentant projets, expériences et certifications.'

  return (
    <section className="bg-gradient-to-r from-slate-800 to-slate-700 text-white py-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold">{name}</h1>
          <p className="mt-3 text-xl text-slate-200">{headline}</p>
          <p className="mt-6 text-slate-300 max-w-2xl">{bio}</p>
          {profile?.website && (
            <p className="mt-3">
              <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-blue-200 underline">
                {profile.website}
              </a>
            </p>
          )}
          <div className="mt-6 flex gap-3">
            <a href="/projects" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Voir mes projets</a>
            <a href="/about" className="border border-white/20 text-white px-4 py-2 rounded">En savoir plus</a>
          </div>
        </div>

        <div className="w-48 h-48 rounded-full bg-white/5 flex items-center justify-center overflow-hidden">
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} alt={`${name} avatar`} className="w-full h-full object-cover" />
          ) : (
            <div className="text-slate-200">Avatar</div>
          )}
        </div>
      </div>
    </section>
  )
}
