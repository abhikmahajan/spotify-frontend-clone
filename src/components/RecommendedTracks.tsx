import React from 'react'
import '../styles/RecommendedTracks.css'

interface Track {
  id: number
  title: string
  artist: string
  image: string
  duration: string
}

interface RecommendedTracksProps {
  queue: Track[]
  currentSong: { id: number; title: string; artist: string; image: string; isPlaying: boolean }
  setCurrentSong: (song: { id: number; title: string; artist: string; image: string; isPlaying: boolean }) => void
}

const RecommendedTracks: React.FC<RecommendedTracksProps> = ({ queue, currentSong, setCurrentSong }) => {
  const handleTrackClick = (track: Track) => {
    setCurrentSong({
      id: track.id,
      title: track.title,
      artist: track.artist,
      image: track.image,
      isPlaying: true,
    })
  }

  return (
    <section className="recommended-tracks">
      <div className="section-title">
        <h2>Recommended Tracks</h2>
        <a href="#" className="see-all">
          See all
        </a>
      </div>

      <div className="tracks-container">
        {queue.map((track, index) => (
          <div
            key={track.id}
            className={`track-item ${currentSong.id === track.id ? 'active' : ''}`}
            onClick={() => handleTrackClick(track)}
          >
            <div className="track-index">{String(index + 1).padStart(2, '0')}</div>
            <img src={track.image} alt={track.title} className="track-image" />
            <div className="track-info">
              <h4 className="track-title">{track.title}</h4>
              <p className="track-artist">{track.artist}</p>
            </div>
            <div className="track-actions">
              <button className="heart-btn">❤️</button>
              <span className="track-duration">{track.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default RecommendedTracks
