import React, { useState } from 'react'
import '../styles/Header.css'

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="header">
      <div className="header-controls">
        <button className="nav-button" title="Go back">
          ◀
        </button>
        <button className="nav-button" title="Go forward">
          ▶
        </button>
      </div>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="What do you want to listen to?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="header-right">
        <button className="header-btn">
          🔔
        </button>
        <button className="profile-btn">
          <div className="profile-avatar">U</div>
          <span>User</span>
          <span className="dropdown">▼</span>
        </button>
      </div>
    </header>
  )
}

export default Header
