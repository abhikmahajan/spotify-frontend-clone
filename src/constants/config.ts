// Application constants
export const APP_NAME = 'Spotify Clone'
export const APP_VERSION = '1.0.0'

// UI Constants
export const SIDEBAR_WIDTH = 300
export const SIDEBAR_COLLAPSED_WIDTH = 80
export const PLAYER_HEIGHT = 90
export const HEADER_HEIGHT = 64

// Timing
export const ANIMATION_DURATION = 300 // ms
export const DEBOUNCE_DELAY = 300 // ms
export const SEARCH_DELAY = 500 // ms

// API Endpoints (for future integration)
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.spotify.com/v1'
export const SPOTIFY_AUTHORIZE_URL = 'https://accounts.spotify.com/authorize'
export const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token'

// Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'spotify_user_preferences',
  PLAYBACK_STATE: 'spotify_playback_state',
  SEARCH_HISTORY: 'spotify_search_history',
  THEME: 'spotify_theme',
}

// Colors
export const COLORS = {
  PRIMARY: '#1DB954',
  PRIMARY_LIGHT: '#1ed760',
  PRIMARY_DARK: '#1aa34a',
  DARK_BG: '#121212',
  DARK_SECONDARY: '#191414',
  TEXT_PRIMARY: '#ffffff',
  TEXT_SECONDARY: '#b3b3b3',
  HOVER_COLOR: '#282828',
  BORDER_COLOR: '#404040',
  ERROR: '#E22134',
  SUCCESS: '#1DB954',
  WARNING: '#FFB81C',
}

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  INVALID_CREDENTIALS: 'Invalid username or password.',
  SESSION_EXPIRED: 'Your session has expired. Please log in again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
}

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  LOGOUT_SUCCESS: 'Successfully logged out.',
  PLAYLIST_CREATED: 'Playlist created successfully!',
  TRACK_ADDED: 'Track added to playlist.',
  TRACK_REMOVED: 'Track removed from playlist.',
}

// Feature Flags
export const FEATURES = {
  ENABLE_SEARCH: true,
  ENABLE_PLAYLIST_CREATION: true,
  ENABLE_SHARING: true,
  ENABLE_NOTIFICATIONS: true,
  ENABLE_DARK_MODE: true,
}

// Breakpoints for responsive design
export const BREAKPOINTS = {
  XS: 480,
  SM: 768,
  MD: 1024,
  LG: 1280,
  XL: 1536,
}

// Responsive grid configurations
export const GRID_CONFIGS = {
  PLAYLISTS: {
    DESKTOP: 'repeat(auto-fill, minmax(200px, 1fr))',
    TABLET: 'repeat(auto-fill, minmax(160px, 1fr))',
    MOBILE: 'repeat(2, 1fr)',
  },
  TRACKS: {
    DESKTOP: 1,
    TABLET: 1,
    MOBILE: 1,
  },
}

// Playlist presets
export const PLAYLIST_PRESETS = [
  'Daily Mix 1',
  'Release Radar',
  'Discovery Weekly',
  'New Music Daily',
  'Today\'s Top Hits',
  'RapCaviar',
  'Pop Rising',
  'Rock Hits',
  'Hip Hop Central',
]

// Placeholder images
export const PLACEHOLDER_IMAGES = {
  ALBUM: 'https://via.placeholder.com/200x200/1DB954/ffffff?text=Album',
  ARTIST: 'https://via.placeholder.com/200x200/4ECDC4/ffffff?text=Artist',
  PLAYLIST: 'https://via.placeholder.com/200x200/FF6B6B/ffffff?text=Playlist',
  TRACK: 'https://via.placeholder.com/56x56/45B7D1/ffffff?text=Track',
  USER: 'https://via.placeholder.com/48x48/1DB954/ffffff?text=User',
}

// Sort options
export const SORT_OPTIONS = [
  { value: 'recent', label: 'Recently Added' },
  { value: 'name', label: 'A - Z' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'date', label: 'Release Date' },
]

// Filter options
export const FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'liked', label: 'Liked' },
  { value: 'downloaded', label: 'Downloaded' },
  { value: 'recent', label: 'Recently Played' },
]
