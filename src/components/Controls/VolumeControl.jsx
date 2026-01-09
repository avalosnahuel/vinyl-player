import { useRef, useCallback } from 'react'
import './Controls.css'

function VolumeControl({ volume, onVolumeChange }) {
  const knobRef = useRef(null)
  const isDragging = useRef(false)

  // Convert volume (0-1) to rotation angle (-135 to 135 degrees)
  const volumeToAngle = (vol) => {
    return -135 + (vol * 270)
  }

  const handleMouseDown = useCallback((e) => {
    isDragging.current = true
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!isDragging.current || !knobRef.current) return

    const rect = knobRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX)
    let degrees = (angle * 180) / Math.PI + 90

    // Normalize to -180 to 180
    if (degrees > 180) degrees -= 360

    // Clamp to -135 to 135
    degrees = Math.max(-135, Math.min(135, degrees))

    // Convert to volume (0-1)
    const newVolume = (degrees + 135) / 270
    onVolumeChange(newVolume)
  }, [onVolumeChange])

  const handleMouseUp = useCallback(() => {
    isDragging.current = false
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }, [handleMouseMove])

  const handleWheel = useCallback((e) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.05 : 0.05
    onVolumeChange(Math.max(0, Math.min(1, volume + delta)))
  }, [volume, onVolumeChange])

  const rotation = volumeToAngle(volume)
  const displayVolume = Math.round(volume * 100)

  return (
    <div className="volume-control">
      <span className="volume-label">Volume</span>
      <div className="volume-knob-container">
        <div
          ref={knobRef}
          className="volume-knob"
          style={{ transform: `rotate(${rotation}deg)` }}
          onMouseDown={handleMouseDown}
          onWheel={handleWheel}
        >
          <div className="volume-indicator" />
        </div>
        <div className="knob-markers">
          {[...Array(11)].map((_, i) => (
            <div
              key={i}
              className="knob-marker"
              style={{ transform: `rotate(${-135 + (i * 27)}deg)` }}
            />
          ))}
        </div>
      </div>
      <span className="volume-value">{displayVolume}%</span>
    </div>
  )
}

export default VolumeControl
