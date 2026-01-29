/**
 * API Service for Spotify Clone
 * This file provides templates and utilities for integrating with the Spotify Web API
 */

import { API_BASE_URL, SPOTIFY_TOKEN_URL } from '../constants/config'

// Types for API responses
export interface SpotifyPlaylist {
  id: string
  name: string
  description: string
  images: Array<{ url: string; height: number; width: number }>
  tracks: {
    total: number
    href: string
  }
  external_urls: {
    spotify: string
  }
  uri: string
}

export interface SpotifyTrack {
  id: string
  name: string
  artists: Array<{ name: string; id: string }>
  album: {
    name: string
    images: Array<{ url: string }>
  }
  duration_ms: number
  external_urls: {
    spotify: string
  }
  uri: string
}

export interface SpotifyArtist {
  id: string
  name: string
  images: Array<{ url: string }>
  followers: {
    total: number
  }
  genres: string[]
  external_urls: {
    spotify: string
  }
}

export interface SpotifyUser {
  id: string
  display_name: string
  images: Array<{ url: string }>
  followers: {
    total: number
  }
  external_urls: {
    spotify: string
  }
}

// Access token management
let accessToken: string | null = null
let tokenExpiry: number | null = null

/**
 * Set access token from authentication flow
 */
export const setAccessToken = (token: string, expiresIn: number): void => {
  accessToken = token
  tokenExpiry = Date.now() + expiresIn * 1000
  localStorage.setItem('spotify_token', token)
  localStorage.setItem('spotify_token_expiry', String(tokenExpiry))
}

/**
 * Get stored access token
 */
export const getAccessToken = (): string | null => {
  if (!accessToken) {
    accessToken = localStorage.getItem('spotify_token')
  }

  // Check if token is expired
  if (tokenExpiry && Date.now() > tokenExpiry) {
    accessToken = null
    localStorage.removeItem('spotify_token')
    localStorage.removeItem('spotify_token_expiry')
  }

  return accessToken
}

/**
 * Clear token on logout
 */
export const clearAccessToken = (): void => {
  accessToken = null
  tokenExpiry = null
  localStorage.removeItem('spotify_token')
  localStorage.removeItem('spotify_token_expiry')
}

/**
 * Generic API request handler
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAccessToken()
  if (!token) {
    throw new Error('No access token available')
  }

  const headers: HeadersInit = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
    ...options.headers,
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    if (response.status === 401) {
      // Token expired or invalid
      clearAccessToken()
      throw new Error('Authentication required')
    }
    throw new Error(`API Error: ${response.statusText}`)
  }

  return response.json()
}

// ============================================================================
// PLAYLIST ENDPOINTS
// ============================================================================

/**
 * Get current user's playlists
 */
export const getUserPlaylists = async (limit = 20, offset = 0): Promise<SpotifyPlaylist[]> => {
  try {
    const response = await apiRequest<{ items: SpotifyPlaylist[] }>(
      `/me/playlists?limit=${limit}&offset=${offset}`
    )
    return response.items
  } catch (error) {
    console.error('Failed to fetch playlists:', error)
    throw error
  }
}

/**
 * Get featured playlists
 */
export const getFeaturedPlaylists = async (limit = 20, offset = 0): Promise<SpotifyPlaylist[]> => {
  try {
    const response = await apiRequest<{ playlists: { items: SpotifyPlaylist[] } }>(
      `/browse/featured-playlists?limit=${limit}&offset=${offset}`
    )
    return response.playlists.items
  } catch (error) {
    console.error('Failed to fetch featured playlists:', error)
    throw error
  }
}

/**
 * Get playlist by ID
 */
export const getPlaylist = async (playlistId: string): Promise<SpotifyPlaylist> => {
  try {
    return await apiRequest<SpotifyPlaylist>(`/playlists/${playlistId}`)
  } catch (error) {
    console.error('Failed to fetch playlist:', error)
    throw error
  }
}

/**
 * Create a new playlist
 */
export const createPlaylist = async (
  name: string,
  description: string,
  isPublic = false
): Promise<SpotifyPlaylist> => {
  try {
    return await apiRequest<SpotifyPlaylist>('/me/playlists', {
      method: 'POST',
      body: JSON.stringify({
        name,
        description,
        public: isPublic,
      }),
    })
  } catch (error) {
    console.error('Failed to create playlist:', error)
    throw error
  }
}

/**
 * Add tracks to playlist
 */
export const addTracksToPlaylist = async (
  playlistId: string,
  trackUris: string[]
): Promise<void> => {
  try {
    await apiRequest(`/playlists/${playlistId}/tracks`, {
      method: 'POST',
      body: JSON.stringify({ uris: trackUris }),
    })
  } catch (error) {
    console.error('Failed to add tracks to playlist:', error)
    throw error
  }
}

// ============================================================================
// TRACK ENDPOINTS
// ============================================================================

/**
 * Get playlist tracks
 */
export const getPlaylistTracks = async (
  playlistId: string,
  limit = 20,
  offset = 0
): Promise<SpotifyTrack[]> => {
  try {
    const response = await apiRequest<{ items: SpotifyTrack[] }>(
      `/playlists/${playlistId}/tracks?limit=${limit}&offset=${offset}`
    )
    return response.items
  } catch (error) {
    console.error('Failed to fetch playlist tracks:', error)
    throw error
  }
}

/**
 * Get track by ID
 */
export const getTrack = async (trackId: string): Promise<SpotifyTrack> => {
  try {
    return await apiRequest<SpotifyTrack>(`/tracks/${trackId}`)
  } catch (error) {
    console.error('Failed to fetch track:', error)
    throw error
  }
}

/**
 * Get user's saved tracks (Liked Songs)
 */
export const getUserSavedTracks = async (limit = 20, offset = 0): Promise<SpotifyTrack[]> => {
  try {
    const response = await apiRequest<{ items: Array<{ track: SpotifyTrack }> }>(
      `/me/tracks?limit=${limit}&offset=${offset}`
    )
    return response.items.map(item => item.track)
  } catch (error) {
    console.error('Failed to fetch saved tracks:', error)
    throw error
  }
}

/**
 * Check if tracks are saved
 */
export const checkSavedTracks = async (trackIds: string[]): Promise<boolean[]> => {
  try {
    return await apiRequest<boolean[]>(`/me/tracks/contains?ids=${trackIds.join(',')}`)
  } catch (error) {
    console.error('Failed to check saved tracks:', error)
    throw error
  }
}

/**
 * Save track to user's library
 */
export const saveTrack = async (trackId: string): Promise<void> => {
  try {
    await apiRequest(`/me/tracks?ids=${trackId}`, { method: 'PUT' })
  } catch (error) {
    console.error('Failed to save track:', error)
    throw error
  }
}

/**
 * Remove track from user's library
 */
export const removeTrack = async (trackId: string): Promise<void> => {
  try {
    await apiRequest(`/me/tracks?ids=${trackId}`, { method: 'DELETE' })
  } catch (error) {
    console.error('Failed to remove track:', error)
    throw error
  }
}

// ============================================================================
// SEARCH ENDPOINTS
// ============================================================================

export interface SearchResults {
  playlists: SpotifyPlaylist[]
  tracks: SpotifyTrack[]
  artists: SpotifyArtist[]
}

/**
 * Search for playlists, tracks, and artists
 */
export const search = async (
  query: string,
  types: ('playlist' | 'track' | 'artist')[] = ['playlist', 'track', 'artist'],
  limit = 20
): Promise<SearchResults> => {
  try {
    const typeString = types.join(',')
    const response = await apiRequest<{
      playlists?: { items: SpotifyPlaylist[] }
      tracks?: { items: SpotifyTrack[] }
      artists?: { items: SpotifyArtist[] }
    }>(`/search?q=${encodeURIComponent(query)}&type=${typeString}&limit=${limit}`)

    return {
      playlists: response.playlists?.items || [],
      tracks: response.tracks?.items || [],
      artists: response.artists?.items || [],
    }
  } catch (error) {
    console.error('Search failed:', error)
    throw error
  }
}

// ============================================================================
// ARTIST ENDPOINTS
// ============================================================================

/**
 * Get artist by ID
 */
export const getArtist = async (artistId: string): Promise<SpotifyArtist> => {
  try {
    return await apiRequest<SpotifyArtist>(`/artists/${artistId}`)
  } catch (error) {
    console.error('Failed to fetch artist:', error)
    throw error
  }
}

/**
 * Get artist's top tracks
 */
export const getArtistTopTracks = async (artistId: string, country = 'US'): Promise<SpotifyTrack[]> => {
  try {
    const response = await apiRequest<{ tracks: SpotifyTrack[] }>(
      `/artists/${artistId}/top-tracks?country=${country}`
    )
    return response.tracks
  } catch (error) {
    console.error('Failed to fetch artist top tracks:', error)
    throw error
  }
}

/**
 * Get similar artists
 */
export const getRelatedArtists = async (artistId: string): Promise<SpotifyArtist[]> => {
  try {
    const response = await apiRequest<{ artists: SpotifyArtist[] }>(
      `/artists/${artistId}/related-artists`
    )
    return response.artists
  } catch (error) {
    console.error('Failed to fetch related artists:', error)
    throw error
  }
}

// ============================================================================
// USER ENDPOINTS
// ============================================================================

/**
 * Get current user's profile
 */
export const getCurrentUser = async (): Promise<SpotifyUser> => {
  try {
    return await apiRequest<SpotifyUser>('/me')
  } catch (error) {
    console.error('Failed to fetch current user:', error)
    throw error
  }
}

/**
 * Get user by ID
 */
export const getUser = async (userId: string): Promise<SpotifyUser> => {
  try {
    return await apiRequest<SpotifyUser>(`/users/${userId}`)
  } catch (error) {
    console.error('Failed to fetch user:', error)
    throw error
  }
}

// ============================================================================
// AUTHENTICATION
// ============================================================================

/**
 * Generate Spotify authorization URL
 */
export const getAuthorizationUrl = (clientId: string, redirectUri: string): string => {
  const scopes = [
    'user-read-private',
    'user-read-email',
    'playlist-read-private',
    'playlist-modify-public',
    'playlist-modify-private',
    'streaming',
    'user-read-playback-state',
    'user-modify-playback-state',
  ]

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: redirectUri,
    scope: scopes.join(' '),
  })

  return `https://accounts.spotify.com/authorize?${params.toString()}`
}

/**
 * Exchange authorization code for access token
 */
export const exchangeCodeForToken = async (
  code: string,
  clientId: string,
  clientSecret: string,
  redirectUri: string
): Promise<void> => {
  try {
    const response = await fetch(SPOTIFY_TOKEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
      },
      body: new URLSearchParams({
        code,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to exchange code for token')
    }

    const data = await response.json()
    setAccessToken(data.access_token, data.expires_in)
  } catch (error) {
    console.error('Token exchange failed:', error)
    throw error
  }
}

// ============================================================================
// UTILITY HELPERS
// ============================================================================

/**
 * Get high quality image from array
 */
export const getHighQualityImage = (
  images: Array<{ url: string; height?: number; width?: number }> | undefined
): string => {
  if (!images || images.length === 0) {
    return 'https://via.placeholder.com/300x300'
  }

  // Return largest image
  return images.reduce((prev, current) => {
    const prevSize = (prev.height || 0) * (prev.width || 0)
    const currentSize = (current.height || 0) * (current.width || 0)
    return currentSize > prevSize ? current : prev
  }).url
}

/**
 * Format milliseconds to MM:SS format
 */
export const formatTrackDuration = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default {
  // Playlists
  getUserPlaylists,
  getFeaturedPlaylists,
  getPlaylist,
  createPlaylist,
  addTracksToPlaylist,

  // Tracks
  getPlaylistTracks,
  getTrack,
  getUserSavedTracks,
  checkSavedTracks,
  saveTrack,
  removeTrack,

  // Search
  search,

  // Artists
  getArtist,
  getArtistTopTracks,
  getRelatedArtists,

  // Users
  getCurrentUser,
  getUser,

  // Auth
  getAuthorizationUrl,
  exchangeCodeForToken,
  getAccessToken,
  setAccessToken,
  clearAccessToken,

  // Utils
  getHighQualityImage,
  formatTrackDuration,
}
