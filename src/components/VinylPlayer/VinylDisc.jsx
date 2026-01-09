function VinylDisc({ isPlaying, trackName }) {
  return (
    <div className={`vinyl-disc ${isPlaying ? 'spinning' : ''}`}>
      <div className="vinyl-label">
        <span className="label-brand">RANSER</span>
        <span className="label-track">{trackName || 'No Track'}</span>
      </div>
    </div>
  )
}

export default VinylDisc
