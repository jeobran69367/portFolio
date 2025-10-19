import MediaGallery from '../../../components/MediaGallery'
import Lightbox from '../../../components/Lightbox'
import Footer from '../../../components/Footer'
import { getProjectById } from '../../../lib/data'

type Props = { params: { id: string } }

export default async function ProjectDetail({ params }: Props) {
  const { id } = params
  const data = await getProjectById(id)
  if (!data) {
    return <div className="p-8">Projet introuvable.</div>
  }

  const images: string[] = data.images ?? []
  const videos: string[] = data.videos ?? []

  return (
    <main className="min-h-screen py-12">
      <section className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
        {data.demo_url && (
          <a href={data.demo_url} className="text-blue-600 mb-4 block">Voir la démo</a>
        )}
        <p className="text-slate-600 mb-6">{data.description}</p>

        <div className="mb-8">
          <Lightbox images={images} />
        </div>

        <MediaGallery images={images} videos={videos} />
      </section>

      <Footer />
    </main>
  )
}
