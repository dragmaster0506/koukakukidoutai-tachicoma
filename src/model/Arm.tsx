import { forwardRef } from 'react'
import * as THREE from 'three'

const Arm = forwardRef<THREE.Group | null>((_, ref) => {
  return (
    <group ref={ref}>
      {/* Upper arm */}
      <mesh position={[0, -0.175, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.045, 0.35, 10]} />
        <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} side={THREE.DoubleSide} />
      </mesh>

      {/* Elbow joint */}
      <mesh position={[0, -0.35, 0]} castShadow>
        <sphereGeometry args={[0.065, 14, 14]} />
        <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Forearm */}
      <group position={[0, -0.35, 0]} rotation={[0.4, 0, 0]}>
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.038, 0.30, 10]} />
          <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} side={THREE.DoubleSide} />
        </mesh>

        {/* Gripper pair */}
        <group position={[0, -0.30, 0]}>
          <mesh position={[-0.03, -0.07, 0]} rotation={[0.2, 0, -0.1]} castShadow>
            <cylinderGeometry args={[0.022, 0.016, 0.14, 8]} />
            <meshStandardMaterial color="#E8EEF4" metalness={0.2} roughness={0.45} />
          </mesh>
          <mesh position={[0.03, -0.07, 0]} rotation={[0.2, 0, 0.1]} castShadow>
            <cylinderGeometry args={[0.022, 0.016, 0.14, 8]} />
            <meshStandardMaterial color="#E8EEF4" metalness={0.2} roughness={0.45} />
          </mesh>
        </group>
      </group>
    </group>
  )
})

Arm.displayName = 'Arm'
export default Arm
