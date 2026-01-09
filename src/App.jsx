import { useState, useCallback, useEffect } from 'react'
import VinylPlayer from './components/VinylPlayer/VinylPlayer'
import AudioSource from './components/AudioSource/AudioSource'
import Equalizer from './components/Equalizer/Equalizer'
import { useAudioPlayer } from './hooks/useAudioPlayer'
import { useEqualizer } from './hooks/useEqualizer'
import './App.css'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function App() {
  const [trackName, setTrackName] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved === 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light')
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  const toggleTheme = useCallback(() => {
    setIsDarkMode(prev => !prev)
  }, [])

  const {
    isPlaying,
    volume,
    currentTime,
    duration,
    isLoaded,
    play,
    pause,
    togglePlay,
    setVolume,
    seek,
    loadFile,
    loadUrl,
    getAudioContext,
    getSourceNode
  } = useAudioPlayer()

  const { bass, mid, treble, setBass, setMid, setTreble } = useEqualizer(
    getAudioContext,
    getSourceNode
  )

  const handleFileSelect = useCallback((file) => {
    setTrackName(file.name.replace(/\.[^/.]+$/, ''))
    loadFile(file)
  }, [loadFile])

  const handleUrlLoad = useCallback((url) => {
    const urlParts = url.split('/')
    const fileName = urlParts[urlParts.length - 1].split('?')[0]
    setTrackName(fileName.replace(/\.[^/.]+$/, '') || 'Stream')
    loadUrl(url)
  }, [loadUrl])

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-branding">
          <h1 className="app-title">Ranser</h1>
          <p className="app-subtitle">Vinyl Experience</p>
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? <SunIcon /> : <MoonIcon />}
        </button>
      </header>

      <VinylPlayer
        isPlaying={isPlaying}
        isLoaded={isLoaded}
        trackName={trackName}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        onTogglePlay={togglePlay}
        onVolumeChange={setVolume}
        onSeek={seek}
      />

      <Equalizer
        bass={bass}
        mid={mid}
        treble={treble}
        onBassChange={setBass}
        onMidChange={setMid}
        onTrebleChange={setTreble}
      />

      <AudioSource
        onFileSelect={handleFileSelect}
        onUrlLoad={handleUrlLoad}
        currentTrack={trackName}
      />
    </div>
  )
}

export default App
