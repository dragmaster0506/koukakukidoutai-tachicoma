import { forwardRef } from 'react'
import * as THREE from 'three'

interface EyeProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

/**
 * Single Tachikoma eye:
 * - Large spherical sensor pod (like a bowling ball)
 * - Emissive cyan material that pulses with GSAP
 * - 3 small dark pinholes arranged in a triangle on the front face
 */
const Eye = forwardRef<THREE.MeshStandardMaterial | null, EyeProps>(
  ({ position = [0, 0, 0], rotation = [0, 0, 0] }, ref) => {
    // Pinhole positions in a triangle on the front face of the sphere
    // centered slightly toward the front (-Z)
    const pinholes: [number, number, number][] = [
      [0, 0.06, -0.155],     // top-center
      [-0.055, -0.04, -0.155], // bottom-left
      [0.055, -0.04, -0.155],  // bottom-right
    ]

    return (
      <group position={position} rotation={rotation}>
        {/* Sensor sphere - large, prominent, protrudes from head face */}
        <mesh castShadow>
          <sphereGeometry args={[0.165, 24, 20]} />
          <meshStandardMaterial
            ref={ref}
            color="#00CFFF"
            emissive="#003F6B"
            emissiveIntensity={0.6}
            metalness={0.05}
            roughness={0.08}
            envMapIntensity={0.8}
          />
        </mesh>

        {/* Socket ring where eye meets face panel */}
        <mesh castShadow>
          <torusGeometry args={[0.165, 0.022, 8, 24]} />
          <meshStandardMaterial color="#1A2540" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* 3 pinholes - dark dots in triangular arrangement */}
        {pinholes.map((pos, i) => (
          <mesh key={i} position={pos} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.05, 8]} />
            <meshStandardMaterial color="#040810" metalness={0.9} roughness={0.05} />
          </mesh>
        ))}
      </group>
    )
  }
)

Eye.displayName = 'Eye'
export default Eye
