import { useCallback, useRef } from 'react'
import './Equalizer.css'

function EQSlider({ label, value, onChange, min = -12, max = 12 }) {
  const containerRef = useRef(null)
  const isDragging = useRef(false)

  // Convert dB value to percentage position (0-100)
  const valueToPosition = (val) => {
    return ((val - min) / (max - min)) * 100
  }

  // Convert percentage position to dB value
  const positionToValue = (pos) => {
    return min + (pos / 100) * (max - min)
  }

  const handleMouseDown = useCallback((e) => {
    isDragging.current = true
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    handleMouseMove(e)
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!isDragging.current || !containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const y = e.clientY - rect.top
    const height = rect.height
    const percentage = 100 - ((y / height) * 100)
    const clampedPercentage = Math.max(0, Math.min(100, percentage))
    const newValue = positionToValue(clampedPercentage)
    onChange(Math.round(newValue))
  }, [onChange])

  const handleMouseUp = useCallback(() => {
    isDragging.current = false
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }, [handleMouseMove])

  const position = valueToPosition(value)
  const thumbTop = 10 + (130 * (1 - position / 100))
  const fillHeight = (position / 100) * 130

  const displayValue = value > 0 ? `+${value}` : value

  return (
    <div className="eq-slider-group">
      <span className="eq-label">{label}</span>
      <div
        ref={containerRef}
        className="eq-slider-container"
        onMouseDown={handleMouseDown}
      >
        <div className="eq-slider-track" />
        <div
          className="eq-slider-fill"
          style={{ height: `${fillHeight}px` }}
        />
        <div
          className="eq-slider-thumb"
          style={{ top: `${thumbTop}px` }}
        />
        <div className="eq-scale">
          <span className="eq-scale-mark">+12</span>
          <span className="eq-scale-mark">0</span>
          <span className="eq-scale-mark">-12</span>
        </div>
      </div>
      <span className="eq-value">{displayValue} dB</span>
    </div>
  )
}

function Equalizer({ bass, mid, treble, onBassChange, onMidChange, onTrebleChange }) {
  return (
    <div className="equalizer">
      <h3 className="equalizer-title">Equalizer</h3>
      <div className="eq-sliders">
        <EQSlider
          label="Bass"
          value={bass}
          onChange={onBassChange}
        />
        <EQSlider
          label="Mid"
          value={mid}
          onChange={onMidChange}
        />
        <EQSlider
          label="Treble"
          value={treble}
          onChange={onTrebleChange}
        />
      </div>
    </div>
  )
}

export default Equalizer
