import { forwardRef } from 'react'
import * as THREE from 'three'

interface EyeProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

const pinholeOffsets: [number, number, number][] = [
  [0, 0.04, -0.12],
  [-0.05, -0.03, -0.12],
  [0.05, -0.03, -0.12],
]

const Eye = forwardRef<THREE.MeshStandardMaterial | null, EyeProps>(
  ({ position = [0, 0, 0], rotation = [0, 0, 0] }, ref) => {
    return (
      <group position={position} rotation={rotation}>
        <mesh>
          <sphereGeometry args={[0.13, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial
            ref={ref}
            color="#00CFFF"
            emissive="#003F6B"
            emissiveIntensity={0.6}
            metalness={0.0}
            roughness={0.1}
          />
        </mesh>
        {pinholeOffsets.map((pos, i) => (
          <mesh key={i} position={pos} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.04, 8]} />
            <meshStandardMaterial color="#050810" metalness={0.8} roughness={0.1} />
          </mesh>
        ))}
      </group>
    )
  }
)

Eye.displayName = 'Eye'
export default Eye
