import React from 'react'
import '../styles/MainContent.css'
import Hero from './Hero'
import PlaylistGrid from './PlaylistGrid'
import RecommendedTracks from './RecommendedTracks'

interface Song {
  id: number
  title: string
  artist: string
  image: string
  isPlaying: boolean
}

interface MainContentProps {
  currentSong: Song
  setCurrentSong: (song: Song) => void
  queue: Array<{
    id: number
    title: string
    artist: string
    image: string
    duration: string
  }>
}

const MainContent: React.FC<MainContentProps> = ({ currentSong, setCurrentSong, queue }) => {
  return (
    <main className="main-content">
      <Hero />
      <PlaylistGrid currentSong={currentSong} setCurrentSong={setCurrentSong} />
      <RecommendedTracks queue={queue} currentSong={currentSong} setCurrentSong={setCurrentSong} />
    </main>
  )
}

export default MainContent
