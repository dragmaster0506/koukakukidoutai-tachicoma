export default function TitleCard() {
  return (
    <div style={{
      position: 'absolute',
      top: '24px',
      left: '24px',
      color: '#00CFFF',
      fontFamily: "'Share Tech Mono', 'Courier New', monospace",
      background: 'rgba(6, 11, 20, 0.75)',
      backdropFilter: 'blur(4px)',
      border: '1px solid rgba(0, 207, 255, 0.25)',
      padding: '16px 20px',
      lineHeight: 1.5,
      userSelect: 'none',
    }}>
      <div style={{ fontSize: '11px', color: '#4488BB', letterSpacing: '2px', marginBottom: '4px' }}>
        GHOST IN THE SHELL
      </div>
      <div style={{ fontSize: '22px', fontWeight: 'bold', letterSpacing: '3px' }}>
        タチコマ
      </div>
      <div style={{ fontSize: '13px', letterSpacing: '2px', color: '#88BBDD' }}>
        TACHIKOMA
      </div>
      <div style={{
        marginTop: '10px',
        paddingTop: '10px',
        borderTop: '1px solid rgba(0, 207, 255, 0.2)',
        fontSize: '10px',
        color: '#4488BB',
        letterSpacing: '1px',
      }}>
        <div>TYPE: SPIDER TANK AI</div>
        <div>UNIT: SECTION 9</div>
        <div>STATUS: <span style={{ color: '#00FF88' }}>ACTIVE</span></div>
      </div>
    </div>
  )
}
