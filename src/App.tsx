import React, { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import MainContent from './components/MainContent'
import Player from './components/Player'

function App() {
  const [currentSong, setCurrentSong] = useState({
    id: 1,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    image: '/ab67616d0000b2734f0fd9dad63977146e685700',
    isPlaying: false,
  })

  const [queue] = useState([
    {
      id: 1,
      title: 'Blinding Lights',
      artist: 'The Weeknd',
      image: '/ab67616d0000b2734f0fd9dad63977146e685700',
      duration: '3:20',
    },
    {
      id: 2,
      title: 'Heat Waves',
      artist: 'Glass Animals',
      image: '/ab67616d0000b273a4e204a2f81d4efccca14b4b',
      duration: '3:59',
    },
    {
      id: 3,
      title: 'Anti-Hero',
      artist: 'Taylor Swift',
      image: '/ab67616d0000b273c10e3c5f139de022acb59a52',
      duration: '3:34',
    },
  ])

  return (
    <div className="spotify-app">
      <div className="app-container">
        <Sidebar />
        <div className="main-wrapper">
          <Header />
          <MainContent currentSong={currentSong} setCurrentSong={setCurrentSong} queue={queue} />
        </div>
      </div>
      <Player currentSong={currentSong} setCurrentSong={setCurrentSong} queue={queue} />
    </div>
  )
}

export default App
