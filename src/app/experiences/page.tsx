import ExperienceCard from '../../components/ExperienceCard'

export default function ExperiencesPage() {
  const data = [
    {
      title: 'Développeur Fullstack',
      company: 'Entreprise A',
      start: '2022-01',
      end: '2024-05',
      description: 'Travail sur des applications web modernes avec Next.js et Supabase.'
    },
    {
      title: 'Ingénieur Logiciel',
      company: 'Entreprise B',
      start: '2019-06',
      end: '2021-12',
      description: 'Conception et maintenance de systèmes backend.'
    }
  ]

  return (
    <main className="min-h-screen py-12">
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">Expériences</h2>
        <div className="grid gap-4">
          {data.map((e) => (
            <ExperienceCard key={e.title} {...e} />
          ))}
        </div>
      </section>
    </main>
  )
}
