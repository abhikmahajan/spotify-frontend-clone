import React, { useState } from 'react'
import '../styles/Sidebar.css'

const Sidebar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(true)
  const [likedPlaylists, setLikedPlaylists] = useState([
    { id: 1, name: 'Liked Songs', icon: '❤️' },
    { id: 2, name: 'Your Episodes', icon: '🎙️' },
  ])

  const playlists = [
    { id: 1, name: 'Daily Mix 1', color: '#FF6B6B', image: '/ab67616d0000b2734f0fd9dad63977146e685700' },
    { id: 2, name: 'Release Radar', color: '#4ECDC4', image: '/ab67616d0000b273a4e204a2f81d4efccca14b4b' },
    { id: 3, name: 'Discovery Weekly', color: '#45B7D1', image: '/ab67616d0000b273c10e3c5f139de022acb59a52' },
    { id: 4, name: 'New Music Daily', color: '#96CEB4', image: '/ab67616d0000b273c37791cb73297c6ec99e4732' },
    { id: 5, name: 'Today\'s Top Hits', color: '#FFEAA7', image: '/ab67706c0000da843f76f07b4ac198bed3eaf4ff' },
  ]

  return (
    <aside className={`sidebar ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="sidebar-header">
        <div className="logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="white" strokeWidth="2" />
            <path
              d="M12 10L22 16L12 22V10Z"
              fill="white"
            />
          </svg>
          {isExpanded && <span className="logo-text">Spotify</span>}
        </div>
        <button
          className="toggle-btn"
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? 'Collapse' : 'Expand'}
        >
          {isExpanded ? '◀' : '▶'}
        </button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <NavLink icon="🏠" label="Home" active={true} />
          <NavLink icon="🔍" label="Search" />
          <NavLink icon="📚" label="Your Library" />
        </div>

        {isExpanded && (
          <>
            <div className="nav-section">
              <div className="section-header">
                <span>PLAYLISTS</span>
                <button className="create-btn" title="Create Playlist">
                  ➕
                </button>
              </div>
              {likedPlaylists.map(playlist => (
                <NavLink
                  key={playlist.id}
                  icon={playlist.icon}
                  label={playlist.name}
                />
              ))}
            </div>

            <div className="nav-section playlists-list">
              {playlists.map(playlist => (
                <div key={playlist.id} className="playlist-item">
                  <img src={playlist.image} alt={playlist.name} className="playlist-thumbnail" />
                  <span className="playlist-name">{playlist.name}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </nav>

      {isExpanded && (
        <div className="sidebar-footer">
          <button className="footer-btn">
            <span>📱</span>
            <span>Download the app</span>
          </button>
        </div>
      )}
    </aside>
  )
}

interface NavLinkProps {
  icon: string
  label: string
  active?: boolean
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, active = false }) => (
  <a href="#" className={`nav-link ${active ? 'active' : ''}`}>
    <span className="nav-icon">{icon}</span>
    <span className="nav-label">{label}</span>
  </a>
)

export default Sidebar
