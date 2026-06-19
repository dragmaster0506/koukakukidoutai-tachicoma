import { forwardRef, RefObject } from 'react'
import * as THREE from 'three'
import Eyes from './Eyes'

interface HeadProps {
  eyeMatRefs: [
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
  ]
}

const Head = forwardRef<THREE.Group | null, HeadProps>(({ eyeMatRefs }, ref) => {
  return (
    <group ref={ref} position={[0, 0.18, -1.22]}>
      <mesh scale={[1.0, 0.88, 1.0]} castShadow>
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} envMapIntensity={1.2} />
      </mesh>

      {/* Sensor band */}
      <mesh position={[0, -0.06, 0]} rotation={[0.15, 0, 0]} castShadow>
        <torusGeometry args={[0.48, 0.055, 8, 32]} />
        <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.3} />
      </mesh>

      <Eyes matRefs={eyeMatRefs} />
    </group>
  )
})

Head.displayName = 'Head'
export default Head
