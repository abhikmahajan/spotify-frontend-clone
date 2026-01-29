// Mock data for development
export const mockPlaylists = [
  {
    id: 1,
    title: 'Daily Mix 1',
    image: '/ab67616d0000b2734f0fd9dad63977146e685700',
    description: 'Taylor Swift, The Weeknd, and more',
    color: '#FF6B6B',
  },
  {
    id: 2,
    title: 'Release Radar',
    image: '/ab67616d0000b273a4e204a2f81d4efccca14b4b',
    description: 'Your weekly new release playlist',
    color: '#4ECDC4',
  },
  {
    id: 3,
    title: 'Discovery Weekly',
    image: '/ab67616d0000b273c10e3c5f139de022acb59a52',
    description: 'A fresh mix of new music, personalized just for you',
    color: '#45B7D1',
  },
  {
    id: 4,
    title: 'New Music Daily',
    image: '/ab67616d0000b273c37791cb73297c6ec99e4732',
    description: 'Hottest new releases updated daily',
    color: '#96CEB4',
  },
  {
    id: 5,
    title: 'Today\'s Top Hits',
    image: '/ab67706c0000da843f76f07b4ac198bed3eaf4ff',
    description: 'The most-streamed songs right now',
    color: '#FFEAA7',
  },
  {
    id: 6,
    title: 'RapCaviar',
    image: '/morning_default.jpg',
    description: 'The hottest rap tracks right now',
    color: '#A8E6CF',
  },
]

export const mockTracks = [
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
  {
    id: 4,
    title: 'As It Was',
    artist: 'Harry Styles',
    image: '/ab67616d0000b273c37791cb73297c6ec99e4732',
    duration: '2:32',
  },
  {
    id: 5,
    title: 'Levitating',
    artist: 'Dua Lipa',
    image: '/ab67706c0000da843f76f07b4ac198bed3eaf4ff',
    duration: '3:23',
  },
]

export const mockLikedPlaylists = [
  { id: 1, name: 'Liked Songs', icon: '❤️' },
  { id: 2, name: 'Your Episodes', icon: '🎙️' },
]

export const mockGenres = [
  'Pop',
  'Rock',
  'Hip-Hop',
  'R&B',
  'Jazz',
  'Classical',
  'Electronic',
  'Country',
  'Latin',
  'K-Pop',
  'Indie',
  'Metal',
]

export const mockArtists = [
  { id: 1, name: 'The Weeknd', followers: '75M' },
  { id: 2, name: 'Taylor Swift', followers: '89M' },
  { id: 3, name: 'Bad Bunny', followers: '68M' },
  { id: 4, name: 'Harry Styles', followers: '52M' },
  { id: 5, name: 'Dua Lipa', followers: '48M' },
  { id: 6, name: 'Billie Eilish', followers: '44M' },
]

// Utility functions for formatting
export const formatDuration = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export const formatFollowers = (count: number): string => {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`
  }
  return count.toString()
}

export const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
  return date.toLocaleDateString('en-US', options)
}

// Types
export interface Playlist {
  id: number
  title: string
  image: string
  description: string
  color?: string
}

export interface Track {
  id: number
  title: string
  artist: string
  image: string
  duration: string
}

export interface Artist {
  id: number
  name: string
  followers: string
}

export interface Song {
  id: number
  title: string
  artist: string
  image: string
  isPlaying: boolean
}
