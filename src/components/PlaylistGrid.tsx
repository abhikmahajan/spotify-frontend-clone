import React from 'react'
import '../styles/PlaylistGrid.css'

interface PlaylistGridProps {
  currentSong: { id: number; title: string; artist: string; image: string; isPlaying: boolean }
  setCurrentSong: (song: { id: number; title: string; artist: string; image: string; isPlaying: boolean }) => void
}

const PlaylistGrid: React.FC<PlaylistGridProps> = ({ currentSong, setCurrentSong }) => {
  const playlists = [
    {
      id: 1,
      title: 'Daily Mix 1',
      image: '/ab67616d0000b2734f0fd9dad63977146e685700',
      description: 'Taylor Swift, The Weeknd, and more',
    },
    {
      id: 2,
      title: 'Release Radar',
      image: '/ab67616d0000b273a4e204a2f81d4efccca14b4b',
      description: 'Your weekly new release playlist',
    },
    {
      id: 3,
      title: 'Discovery Weekly',
      image: '/ab67616d0000b273c10e3c5f139de022acb59a52',
      description: 'A fresh mix of new music, personalized just for you',
    },
    {
      id: 4,
      title: 'New Music Daily',
      image: '/ab67616d0000b273c37791cb73297c6ec99e4732',
      description: 'Hottest new releases updated daily',
    },
    {
      id: 5,
      title: 'Today\'s Top Hits',
      image: '/ab67706c0000da843f76f07b4ac198bed3eaf4ff',
      description: 'The most-streamed songs right now',
    },
    {
      id: 6,
      title: 'RapCaviar',
      image: '/morning_default.jpg',
      description: 'The hottest rap tracks right now',
    },
  ]

  const handlePlaylistClick = (playlist: { id: number; title: string }) => {
    const imageMap: { [key: number]: string } = {
      1: '/ab67616d0000b2734f0fd9dad63977146e685700',
      2: '/ab67616d0000b273a4e204a2f81d4efccca14b4b',
      3: '/ab67616d0000b273c10e3c5f139de022acb59a52',
      4: '/ab67616d0000b273c37791cb73297c6ec99e4732',
      5: '/ab67706c0000da843f76f07b4ac198bed3eaf4ff',
      6: '/morning_default.jpg',
    }

    setCurrentSong({
      id: playlist.id,
      title: playlist.title,
      artist: 'Various Artists',
      image: imageMap[playlist.id] || '/morning_default.jpg',
      isPlaying: true,
    })
  }

  return (
    <section className="playlist-grid">
      <div className="section-title">
        <h2>Your Playlists</h2>
        <a href="#" className="see-all">
          See all
        </a>
      </div>
      <div className="playlists">
        {playlists.map(playlist => (
          <div
            key={playlist.id}
            className={`playlist-card ${currentSong.id === playlist.id ? 'active' : ''}`}
            onClick={() => handlePlaylistClick(playlist)}
          >
            <div className="playlist-image-wrapper">
              <img src={playlist.image} alt={playlist.title} className="playlist-image" />
              <button className="play-button">▶</button>
            </div>
            <h3 className="playlist-title">{playlist.title}</h3>
            <p className="playlist-description">{playlist.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PlaylistGrid
