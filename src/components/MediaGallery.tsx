type Props = {
  images?: string[]
  videos?: string[] // video urls (YouTube links or embed urls)
}

export default function MediaGallery({ images = [], videos = [] }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {images.map((src, i) => (
        <img key={i} src={src} alt={`media-${i}`} className="w-full h-64 object-cover rounded" />
      ))}

      {videos.map((v, i) => {
        // If youtube link, convert to embed
        let embed = v
        if (v.includes('youtube.com') || v.includes('youtu.be')) {
          const idMatch = v.split('v=')[1] || v.split('/').pop()
          const vid = idMatch ? idMatch.split('&')[0] : ''
          embed = `https://www.youtube.com/embed/${vid}`
        }
        return (
          <div key={`vid-${i}`} className="w-full h-64 bg-black rounded overflow-hidden">
            <iframe src={embed} title={`video-${i}`} className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
          </div>
        )
      })}
    </div>
  )
}
