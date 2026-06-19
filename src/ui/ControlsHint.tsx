import { useEffect, useState } from 'react'

export default function ControlsHint() {
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const showTimer = setTimeout(() => setOpacity(1), 1500)
    const hideTimer = setTimeout(() => setOpacity(0), 7500)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  return (
    <div style={{
      position: 'absolute',
      bottom: '28px',
      left: '50%',
      transform: 'translateX(-50%)',
      color: '#4488BB',
      fontFamily: "'Share Tech Mono', 'Courier New', monospace",
      fontSize: '12px',
      letterSpacing: '1.5px',
      opacity,
      transition: 'opacity 0.8s ease',
      userSelect: 'none',
      whiteSpace: 'nowrap',
      background: 'rgba(6, 11, 20, 0.5)',
      padding: '8px 20px',
      border: '1px solid rgba(0, 207, 255, 0.15)',
    }}>
      [ DRAG ] ORBIT &nbsp;&nbsp; [ SCROLL ] ZOOM &nbsp;&nbsp; [ DOUBLE-CLICK ] RESET
    </div>
  )
}
