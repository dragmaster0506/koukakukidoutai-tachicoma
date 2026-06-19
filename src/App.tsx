import TachikomaScene from './scene/TachikomaScene'
import UI from './ui/UI'

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <TachikomaScene />
      <UI />
    </div>
  )
}
