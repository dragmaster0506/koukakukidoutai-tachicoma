import TitleCard from './TitleCard'
import ControlsHint from './ControlsHint'

export default function UI() {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
    }}>
      <TitleCard />
      <ControlsHint />
    </div>
  )
}
