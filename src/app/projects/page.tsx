import { getProjects } from '../../lib/data'
import Hero from '../../components/Hero'
import Footer from '../../components/Footer'
import ProjectCardWrapper from '../../components/ProjectCardWrapper'
import { getProfile } from '../../lib/data'

export default async function ProjectsPage() {
  const profile = await getProfile()
  let projects = await getProjects()
  // if profile contains nested projects (when using supabaseAdmin select), prefer that
  if (profile?.projects && Array.isArray(profile.projects) && profile.projects.length > 0) {
    projects = profile.projects
  }

  return (
    <main className="min-h-screen">
      <Hero profile={profile} />

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Projets</h1>
              <p className="mt-2 text-slate-600">Sélection de projets professionnels avec images, vidéos et démonstrations.</p>
            </div>
            <a href="#" className="inline-block bg-blue-600 text-white px-4 py-2 rounded">Voir le CV</a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects?.map((p: { id: string; title: string; description?: string; thumbnail_url?: string; tags?: string[] }) => (
              <div key={p.id}>
                <ProjectCardWrapper id={p.id} title={p.title} description={p.description} thumbnail={p.thumbnail_url} tags={p.tags} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
