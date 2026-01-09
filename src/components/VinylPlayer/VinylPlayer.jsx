import './VinylPlayer.css'
import PlayerBase from './PlayerBase'
import PlaybackControls from '../Controls/PlaybackControls'
import VolumeControl from '../Controls/VolumeControl'

function formatTime(seconds) {
  if (isNaN(seconds) || !isFinite(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function VinylPlayer({
  isPlaying,
  isLoaded,
  trackName,
  currentTime,
  duration,
  volume,
  onTogglePlay,
  onVolumeChange,
  onSeek
}) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleProgressClick = (e) => {
    if (!isLoaded || duration === 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    const newTime = percentage * duration
    onSeek(newTime)
  }

  return (
    <div className="vinyl-player">
      <div className="player-content">
        <PlayerBase isPlaying={isPlaying} trackName={trackName} />

        <div className="controls-panel">
          <div className="power-indicator">
            <div className={`power-led ${isLoaded ? 'on' : ''}`} />
            <span className="power-label">Power</span>
          </div>

          <div className="track-display">
            <div className="track-name">
              {trackName || 'No track loaded'}
            </div>
            <div className="track-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
            <div className="progress-container" onClick={handleProgressClick}>
              <div
                className="progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <PlaybackControls
            isPlaying={isPlaying}
            isLoaded={isLoaded}
            onTogglePlay={onTogglePlay}
          />

          <VolumeControl
            volume={volume}
            onVolumeChange={onVolumeChange}
          />
        </div>
      </div>
    </div>
  )
}

export default VinylPlayer
