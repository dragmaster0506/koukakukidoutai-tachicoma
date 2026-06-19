import Arm from './Arm'

export default function Arms() {
  return (
    <group>
      {/* Left arm */}
      <group position={[-0.28, -0.18, -1.45]} rotation={[0.5, 0, -0.3]}>
        <Arm />
      </group>

      {/* Right arm (mirrored X) */}
      <group position={[0.28, -0.18, -1.45]} rotation={[0.5, 0, 0.3]} scale={[-1, 1, 1]}>
        <Arm />
      </group>
    </group>
  )
}
