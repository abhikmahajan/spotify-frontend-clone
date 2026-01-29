import React, { useState } from 'react'
import '../styles/Player.css'

interface PlayerProps {
  currentSong: { id: number; title: string; artist: string; image: string; isPlaying: boolean }
  setCurrentSong: (song: { id: number; title: string; artist: string; image: string; isPlaying: boolean }) => void
  queue: Array<{ id: number; title: string; artist: string; image: string; duration: string }>
}

const Player: React.FC<PlayerProps> = ({ currentSong, setCurrentSong, queue }) => {
  const [progress, setProgress] = useState(45)
  const [volume, setVolume] = useState(70)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    setCurrentSong({
      ...currentSong,
      isPlaying: !isPlaying,
    })
  }

  const handleNext = () => {
    const currentIndex = queue.findIndex(track => track.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % queue.length
    setCurrentSong({
      id: queue[nextIndex].id,
      title: queue[nextIndex].title,
      artist: queue[nextIndex].artist,
      image: queue[nextIndex].image,
      isPlaying: true,
    })
  }

  const handlePrevious = () => {
    const currentIndex = queue.findIndex(track => track.id === currentSong.id)
    const prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1
    setCurrentSong({
      id: queue[prevIndex].id,
      title: queue[prevIndex].title,
      artist: queue[prevIndex].artist,
      image: queue[prevIndex].image,
      isPlaying: true,
    })
  }

  return (
    <footer className="player">
      <div className="player-left">
        <img src={currentSong.image} alt={currentSong.title} className="player-album" />
        <div className="player-song-info">
          <h4 className="player-song-title">{currentSong.title}</h4>
          <p className="player-song-artist">{currentSong.artist}</p>
        </div>
        <button className="heart-btn-player">❤️</button>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button className="control-btn" title="Shuffle">
            🔀
          </button>
          <button className="control-btn" onClick={handlePrevious} title="Previous">
            ⏮️
          </button>
          <button
            className={`play-btn ${isPlaying ? 'playing' : ''}`}
            onClick={handlePlayPause}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          <button className="control-btn" onClick={handleNext} title="Next">
            ⏭️
          </button>
          <button className="control-btn" title="Repeat">
            🔁
          </button>
        </div>

        <div className="player-progress">
          <span className="progress-time">1:32</span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
              onClick={(e) => {
                const bar = e.currentTarget.parentElement
                if (bar) {
                  const percent = (e.clientX - bar.getBoundingClientRect().left) / bar.offsetWidth
                  setProgress(percent * 100)
                }
              }}
            />
          </div>
          <span className="progress-time">3:20</span>
        </div>
      </div>

      <div className="player-right">
        <button className="right-btn" title="Queue">
          📋
        </button>
        <button className="right-btn" title="Devices">
          🔊
        </button>
        <div className="volume-control">
          <span className="volume-icon">🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="volume-slider"
          />
          <span className="volume-label">{volume}</span>
        </div>
      </div>
    </footer>
  )
}

export default Player
