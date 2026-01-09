function Needle({ isPlaying }) {
  return (
    <div className={`tonearm ${isPlaying ? 'playing' : ''}`}>
      <div className="tonearm-head">
        <div className="tonearm-needle" />
      </div>
      <div className="tonearm-arm" />
      <div className="tonearm-base" />
    </div>
  )
}

export default Needle
