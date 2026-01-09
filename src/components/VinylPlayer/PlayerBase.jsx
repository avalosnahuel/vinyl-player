import VinylDisc from './VinylDisc'
import Needle from './Needle'

function PlayerBase({ isPlaying, trackName }) {
  return (
    <div className="turntable-area">
      <div className="platter">
        <VinylDisc isPlaying={isPlaying} trackName={trackName} />
      </div>
      <Needle isPlaying={isPlaying} />
    </div>
  )
}

export default PlayerBase
