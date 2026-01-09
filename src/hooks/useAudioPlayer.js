import { useState, useRef, useCallback, useEffect } from 'react'

export function useAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(0.7)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  const audioRef = useRef(null)
  const audioContextRef = useRef(null)
  const sourceNodeRef = useRef(null)
  const gainNodeRef = useRef(null)
  const isConnectedRef = useRef(false)

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio()
    audioRef.current.crossOrigin = 'anonymous'

    const audio = audioRef.current

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleDurationChange = () => {
      setDuration(audio.duration)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
    }

    const handleCanPlay = () => {
      setIsLoaded(true)
      setDuration(audio.duration)
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('durationchange', handleDurationChange)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('canplay', handleCanPlay)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('durationchange', handleDurationChange)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('canplay', handleCanPlay)
      audio.pause()
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  // Initialize Web Audio API
  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      gainNodeRef.current = audioContextRef.current.createGain()
      gainNodeRef.current.gain.value = volume
      gainNodeRef.current.connect(audioContextRef.current.destination)
    }

    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume()
    }

    if (!isConnectedRef.current && audioRef.current) {
      sourceNodeRef.current = audioContextRef.current.createMediaElementSource(audioRef.current)
      sourceNodeRef.current.connect(gainNodeRef.current)
      isConnectedRef.current = true
    }
  }, [volume])

  const play = useCallback(async () => {
    if (!audioRef.current || !isLoaded) return

    initAudioContext()

    try {
      await audioRef.current.play()
      setIsPlaying(true)
    } catch (error) {
      console.error('Playback failed:', error)
    }
  }, [isLoaded, initAudioContext])

  const pause = useCallback(() => {
    if (!audioRef.current) return
    audioRef.current.pause()
    setIsPlaying(false)
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }, [isPlaying, play, pause])

  const setVolume = useCallback((newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume))
    setVolumeState(clampedVolume)

    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = clampedVolume
    }
    if (audioRef.current) {
      audioRef.current.volume = clampedVolume
    }
  }, [])

  const seek = useCallback((time) => {
    if (!audioRef.current || !isLoaded) return
    audioRef.current.currentTime = Math.max(0, Math.min(time, duration))
    setCurrentTime(audioRef.current.currentTime)
  }, [isLoaded, duration])

  const loadFile = useCallback((file) => {
    if (!audioRef.current) return

    // Reset state
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setIsLoaded(false)

    const url = URL.createObjectURL(file)
    audioRef.current.src = url

    // Clean up old object URL when loading new file
    audioRef.current.onloadeddata = () => {
      URL.revokeObjectURL(url)
    }
  }, [])

  const loadUrl = useCallback((url) => {
    if (!audioRef.current) return

    // Reset state
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setIsLoaded(false)

    audioRef.current.src = url
  }, [])

  const getAudioContext = useCallback(() => {
    initAudioContext()
    return audioContextRef.current
  }, [initAudioContext])

  const getSourceNode = useCallback(() => {
    return sourceNodeRef.current
  }, [])

  return {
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
  }
}
