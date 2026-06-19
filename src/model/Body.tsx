import { forwardRef } from 'react'
import * as THREE from 'three'

const Body = forwardRef<THREE.Group | null>((_, ref) => {
  return (
    <group ref={ref}>
      {/* Abdomen - main body (large ellipsoid) */}
      <mesh scale={[1.0, 0.78, 1.15]} castShadow>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} envMapIntensity={1.2} />
      </mesh>

      {/* Neck connector */}
      <mesh position={[0, 0.1, -0.85]} rotation={[0.3, 0, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.28, 16]} />
        <meshStandardMaterial color="#4A85BE" metalness={0.4} roughness={0.35} />
      </mesh>

      {/* Abdomen rear antenna nub */}
      <mesh position={[0, 0.7, 0.6]} castShadow>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
})

Body.displayName = 'Body'
export default Body
