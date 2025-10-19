import Hero from '../components/Hero'
import Footer from '../components/Footer'
import { getProfile } from '../lib/data'

export default async function Home() {
  // fetch profile server-side
  const profile = await getProfile()

  return (
    <main className="min-h-screen">
      {/* Hero is a server component */}
      <Hero profile={profile ?? undefined} />
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold">Bienvenue</h2>
          <p className="mt-3 text-slate-600">Ce portfolio met en avant des projets professionnels, expériences et certifications.</p>

          {profile?.projects && profile.projects.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold">Projets récents</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {profile.projects.map((p: { id: string; title: string; description?: string }) => (
                  <div key={p.id}>
                    <a href={`/projects/${p.id}`} className="block border rounded p-3 hover:shadow">
                      <div className="font-medium">{p.title}</div>
                      {p.description && <div className="text-sm text-slate-600 mt-1 line-clamp-2">{p.description}</div>}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {profile?.experiences && profile.experiences.length > 0 && (
        <section className="py-12 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-bold">Expériences</h2>
              <div className="mt-4 grid gap-4">
                {profile.experiences.map((e: { id: string; title: string; company?: string; description?: string }) => (
                  <div key={e.id} className="border rounded p-4 bg-white">
                    <div className="font-semibold">{e.title}</div>
                    {e.company && <div className="text-sm text-slate-500">{e.company}</div>}
                    {e.description && <p className="mt-2 text-slate-600">{e.description}</p>}
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

      {profile?.certifications && profile.certifications.length > 0 && (
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-bold">Certifications</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              {profile.certifications.map((c: { id: string; name: string; issuer?: string }) => (
                <div key={c.id} className="border rounded p-3 bg-white">
                  <div className="font-medium">{c.name}</div>
                  {c.issuer && <div className="text-sm text-slate-500">{c.issuer}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer />
    </main>
  )
}
