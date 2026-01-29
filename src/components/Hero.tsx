import React from 'react'
import '../styles/Hero.css'

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-gradient" />
      <div className="hero-content">
        <h1>Good evening</h1>
        <p>Check out the latest music and playlists</p>
      </div>
      <div className="hero-actions">
        <button className="btn-primary">
          ▶ Play
        </button>
        <button className="btn-secondary">
          ❤️ Like
        </button>
      </div>
    </section>
  )
}

export default Hero
