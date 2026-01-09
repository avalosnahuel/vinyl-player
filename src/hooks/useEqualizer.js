import { useState, useRef, useEffect, useCallback } from 'react'

export function useEqualizer(getAudioContext, getSourceNode) {
  const [bass, setBassState] = useState(0)
  const [mid, setMidState] = useState(0)
  const [treble, setTrebleState] = useState(0)

  const bassFilterRef = useRef(null)
  const midFilterRef = useRef(null)
  const trebleFilterRef = useRef(null)
  const isConnectedRef = useRef(false)

  const initEqualizer = useCallback(() => {
    const audioContext = getAudioContext()
    const sourceNode = getSourceNode()

    if (!audioContext || !sourceNode || isConnectedRef.current) return

    // Create bass filter (lowshelf at 320Hz)
    bassFilterRef.current = audioContext.createBiquadFilter()
    bassFilterRef.current.type = 'lowshelf'
    bassFilterRef.current.frequency.value = 320
    bassFilterRef.current.gain.value = bass

    // Create mid filter (peaking at 1000Hz)
    midFilterRef.current = audioContext.createBiquadFilter()
    midFilterRef.current.type = 'peaking'
    midFilterRef.current.frequency.value = 1000
    midFilterRef.current.Q.value = 1
    midFilterRef.current.gain.value = mid

    // Create treble filter (highshelf at 3200Hz)
    trebleFilterRef.current = audioContext.createBiquadFilter()
    trebleFilterRef.current.type = 'highshelf'
    trebleFilterRef.current.frequency.value = 3200
    trebleFilterRef.current.gain.value = treble

    // Disconnect source from its current destination
    sourceNode.disconnect()

    // Connect: source -> bass -> mid -> treble -> destination
    sourceNode.connect(bassFilterRef.current)
    bassFilterRef.current.connect(midFilterRef.current)
    midFilterRef.current.connect(trebleFilterRef.current)
    trebleFilterRef.current.connect(audioContext.destination)

    isConnectedRef.current = true
  }, [getAudioContext, getSourceNode, bass, mid, treble])

  // Try to initialize when source becomes available
  useEffect(() => {
    const checkAndInit = () => {
      const sourceNode = getSourceNode()
      if (sourceNode && !isConnectedRef.current) {
        initEqualizer()
      }
    }

    // Check periodically until connected
    const interval = setInterval(checkAndInit, 100)

    return () => clearInterval(interval)
  }, [getSourceNode, initEqualizer])

  const setBass = useCallback((value) => {
    const clampedValue = Math.max(-12, Math.min(12, value))
    setBassState(clampedValue)
    if (bassFilterRef.current) {
      bassFilterRef.current.gain.value = clampedValue
    }
  }, [])

  const setMid = useCallback((value) => {
    const clampedValue = Math.max(-12, Math.min(12, value))
    setMidState(clampedValue)
    if (midFilterRef.current) {
      midFilterRef.current.gain.value = clampedValue
    }
  }, [])

  const setTreble = useCallback((value) => {
    const clampedValue = Math.max(-12, Math.min(12, value))
    setTrebleState(clampedValue)
    if (trebleFilterRef.current) {
      trebleFilterRef.current.gain.value = clampedValue
    }
  }, [])

  return {
    bass,
    mid,
    treble,
    setBass,
    setMid,
    setTreble
  }
}
