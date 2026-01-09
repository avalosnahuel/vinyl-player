import { useState, useRef, useCallback } from 'react'
import './AudioSource.css'

function MusicIcon() {
  return (
    <svg className="drop-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  )
}

function AudioSource({ onFileSelect, onUrlLoad, currentTrack }) {
  const [url, setUrl] = useState('')
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('audio/')) {
      onFileSelect(file)
    }
  }, [onFileSelect])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)

    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('audio/')) {
      onFileSelect(file)
    }
  }, [onFileSelect])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleUrlSubmit = useCallback(() => {
    if (url.trim()) {
      onUrlLoad(url.trim())
      setUrl('')
    }
  }, [url, onUrlLoad])

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleUrlSubmit()
    }
  }, [handleUrlSubmit])

  const handleDropZoneClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  return (
    <div className="audio-source">
      <h3 className="audio-source-title">Load Music</h3>

      <div className="source-options">
        <div
          className={`file-drop-zone ${isDragOver ? 'drag-over' : ''}`}
          onClick={handleDropZoneClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <MusicIcon />
          <p className="drop-text">Drop audio file here</p>
          <p className="drop-subtext">or click to browse</p>
          <input
            ref={fileInputRef}
            type="file"
            className="file-input"
            accept="audio/*"
            onChange={handleFileChange}
          />
        </div>

        <div className="url-input-section">
          <label className="url-label">Or enter URL</label>
          <div className="url-input-wrapper">
            <input
              type="url"
              className="url-input"
              placeholder="https://example.com/song.mp3"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button
              className="load-btn"
              onClick={handleUrlSubmit}
              disabled={!url.trim()}
            >
              Load
            </button>
          </div>
        </div>
      </div>

      {currentTrack && (
        <div className="current-track">
          <span className="current-track-label">Now Playing</span>
          <p className="current-track-name">{currentTrack}</p>
        </div>
      )}
    </div>
  )
}

export default AudioSource
